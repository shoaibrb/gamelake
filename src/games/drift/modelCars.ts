/**
 * Model cars (playtest, `?playtest=cars`): one glTF car (made in Blender from a free model, source and licence
 * in public/drift/cars/SOURCES.md) for every body, each in its own paint, instead of the cars built in code (car.ts).
 * The garage bodies keep their own speed / acceleration / grip; only the look is shared. Until they pass the playtest, the code-built cars stay the default, and they are
 * also the fallback when a model doesn't load.
 *
 * What a model file must look like (the Blender export script makes it so):
 * - metres, +Z = nose, +Y = up, +X = the car's left, standing on y = 0, centred between the axles;
 * - four wheel nodes `wheel_fl`, `wheel_fr`, `wheel_rl`, `wheel_rr` with their origin at the hub and the axle
 *   along X (they spin about X, the front ones steer about Y);
 * - materials by name: `paint*` takes the driver's colour, `brake*` are the tail lamps (lit when braking),
 *   `caliper*` the brake calipers; anything else is drawn as exported;
 * - optional empties `lamp_l` / `lamp_r` where the tail lamps glow (else they are guessed from the body's back).
 */
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import { contactShadow, setModelBuilder, shapeOf, type CarLook, type CarMesh } from "./car";

const FILE = "/drift/cars/car.glb";
const WHEELS = ["wheel_fl", "wheel_fr", "wheel_rl", "wheel_rr"] as const;

/** The loaded models, one per body (each race clones them). */
let model: THREE.Object3D | null = null;
let loading: Promise<boolean> | null = null;

/** Load the car; resolves true when it loaded (then buildCar uses it), false otherwise. */
export function loadCarModels(): Promise<boolean> {
  if (loading) return loading;
  const ld = new GLTFLoader();
  ld.setMeshoptDecoder(MeshoptDecoder);
  loading = ld
    .loadAsync(FILE)
    .then((g) => {
      if (!WHEELS.every((n) => g.scene.getObjectByName(n))) throw new Error("drift car: wheel nodes missing");
      model = g.scene;
      setModelBuilder(buildModelCar);
      return true;
    })
    .catch((e: unknown) => {
      // a broken or missing model: keep the code-built cars, and say why in the console for the playtest
      console.warn(e);
      return false;
    });
  return loading;
}

function buildModelCar(look: CarLook): CarMesh | null {
  const base = model;
  if (!base) return null;
  const root = new THREE.Group();
  const car = base.clone(true);
  root.add(car);

  // per-car paint and brake lamps, so each car can change its own; the rest stays shared with the source
  const mats: { paint?: THREE.MeshPhysicalMaterial; brake?: THREE.MeshStandardMaterial } = {};
  const own = new Map<THREE.Material, THREE.Material>();
  const swap = (m: THREE.Material): THREE.Material => {
    const hit = own.get(m);
    if (hit) return hit;
    const name = m.name.toLowerCase();
    let out: THREE.Material = m;
    if (name.startsWith("paint")) {
      const p = new THREE.MeshPhysicalMaterial({
        color: look.paint,
        metalness: 0.55,
        roughness: 0.34,
        clearcoat: 1,
        clearcoatRoughness: 0.03,
        envMapIntensity: 1.15,
      });
      const s = m as THREE.MeshStandardMaterial;
      // keep the model's detail maps (panel lines, flakes), drop its own colour
      if (s.normalMap) p.normalMap = s.normalMap;
      if (s.aoMap) p.aoMap = s.aoMap;
      mats.paint ??= p;
      out = mats.paint;
    } else if (name.startsWith("brake")) {
      mats.brake ??= new THREE.MeshStandardMaterial({ color: 0x5a0610, emissive: 0xff1430, emissiveIntensity: 1, roughness: 0.25 });
      out = mats.brake;
    } else if (name.startsWith("caliper") && look.caliper !== undefined) {
      out = new THREE.MeshStandardMaterial({ color: look.caliper, roughness: 0.4, metalness: 0.2 });
    }
    own.set(m, out);
    return out;
  };
  car.traverse((o) => {
    const mesh = o as THREE.Mesh;
    if (!mesh.isMesh) return;
    // inner black filler panels (`blockers*`) sit just under the slimmed body and flicker through it
    if (!Array.isArray(mesh.material) && mesh.material.name.toLowerCase().startsWith("blockers")) {
      mesh.visible = false;
      return;
    }
    mesh.castShadow = true;
    mesh.material = Array.isArray(mesh.material) ? mesh.material.map(swap) : swap(mesh.material);
  });
  const { paint, brake } = mats;
  if (!paint || !brake) {
    console.warn(`drift car ${look.body}: no paint or brake material`);
    return null;
  }

  // wheels: each front wheel gets a pivot that steers about Y; the wheel itself spins about X
  root.updateMatrixWorld(true);
  const steer: THREE.Object3D[] = [];
  const wheels: THREE.Object3D[] = [];
  let wr = 0;
  for (const n of WHEELS) {
    const w = car.getObjectByName(n)!;
    const box = new THREE.Box3().setFromObject(w);
    wr = Math.max(wr, (box.max.y - box.min.y) / 2);
    wheels.push(w);
    if (n === "wheel_fl" || n === "wheel_fr") {
      const piv = new THREE.Group();
      w.parent!.add(piv);
      piv.position.copy(w.position);
      piv.quaternion.copy(w.quaternion);
      piv.scale.copy(w.scale);
      piv.add(w);
      w.position.set(0, 0, 0);
      w.quaternion.identity();
      w.scale.set(1, 1, 1);
      steer.push(piv);
    }
  }

  // tail-lamp glow spots: the model's empties, else the two back corners at lamp height
  const box = new THREE.Box3().setFromObject(car);
  const lamps: THREE.Vector3[] = [];
  for (const n of ["lamp_l", "lamp_r"]) {
    const e = car.getObjectByName(n);
    if (e) lamps.push(e.getWorldPosition(new THREE.Vector3()).sub(root.position));
  }
  if (lamps.length < 2) {
    lamps.length = 0;
    const y = box.min.y + (box.max.y - box.min.y) * 0.55;
    for (const sx of [-1, 1]) lamps.push(new THREE.Vector3(sx * box.max.x * 0.72, y, box.min.z - 0.05));
  }

  const hl = (box.max.z - box.min.z) / 2;
  const hw = (box.max.x - box.min.x) / 2;
  root.add(contactShadow(hl, hw));
  return { root, steer, wheels, brake, paint, shape: { ...shapeOf(look.body), wr: wr || shapeOf(look.body).wr }, lamps };
}
