/**
 * Model cars: one glTF car (made in Blender from a free model, source and licence
 * in public/drift/cars/SOURCES.md) for every body, each in its own paint, instead of the cars built in code (car.ts).
 * Every car drives on the `gt` spec and differs only by paint; the code-built cars are the fallback when the model doesn't load.
 *
 * What a model file must look like (the Blender export script makes it so):
 * - metres, +Z = nose, +Y = up, +X = the car's left, standing on y = 0, centred between the axles;
 * - four wheel nodes `wheel_fl`, `wheel_fr`, `wheel_rl`, `wheel_rr` with their origin at the hub and the axle
 *   along X (they spin about X, the front ones steer about Y);
 * - materials by name: `paint*` takes the driver's colour, `brake*` are the tail lamps (lit when braking),
 *   `caliper*` the brake calipers; `glass`, `chrome`, `rim`, `disc`, `tyre`, `trim`, `blockers`, `head`,
 *   `lamp_cover`, `tail_cover` get the game's own materials (`shared`); anything else is drawn as exported;
 * - optional empties `lamp_l` / `lamp_r` where the tail lamps glow (else they are guessed from the body's back).
 */
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import { contactShadow, setModelBuilder, shapeOf, type CarLook, type CarMesh } from "./car";
import { addKit, KIT_LAMPS } from "./carKit";
import { phoneScreen } from "../shared/phoneTex";
import { guessQuality } from "./quality";

/** The full car (~170k triangles), and a lighter copy (~54k, gltf-transform simplify 0.2, error 0.0015) for phones and the
 *  lighter quality levels: eight full cars were too much for a phone's GPU and download. */
const FILE = "/drift/cars/car.glb";
const LIGHT_FILE = "/drift/cars/car_m.glb";
const WHEELS = ["wheel_fl", "wheel_fr", "wheel_rl", "wheel_rr"] as const;

/** The loaded models, one per body (each race clones them). */
let model: THREE.Object3D | null = null;
let loading: Promise<boolean> | null = null;

/** Load the car; resolves true when it loaded (then buildCar uses it), false otherwise. */
/** Phones and the lighter quality levels get the quarter-detail car (the garage's turntable and the race share one load). */
function lightCar(): boolean {
  const touch = window.matchMedia?.("(pointer: coarse)").matches === true;
  return phoneScreen() || guessQuality(touch) < 2;
}

export function loadCarModels(light = lightCar()): Promise<boolean> {
  if (loading) return loading;
  const ld = new GLTFLoader();
  ld.setMeshoptDecoder(MeshoptDecoder);
  loading = ld
    .loadAsync(light ? LIGHT_FILE : FILE)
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

/** The car's other parts, one material each shared by every car: tinted glass, chrome, metal rims, rubber, lamps. */
const SHARED = new Map<string, THREE.Material>();
function shared(name: string): THREE.Material | null {
  const role = name.split(".")[0];
  const hit = SHARED.get(role);
  if (hit) return hit;
  let m: THREE.Material | null = null;
  switch (role) {
    case "glass": // dark tinted windows that mirror the sky
      m = new THREE.MeshPhysicalMaterial({ color: 0x0b1118, metalness: 0, roughness: 0.03, clearcoat: 1, clearcoatRoughness: 0, envMapIntensity: 1.8, reflectivity: 1 });
      break;
    case "chrome":
      m = new THREE.MeshStandardMaterial({ color: 0xe6e9ee, metalness: 1, roughness: 0.08, envMapIntensity: 1.4 });
      break;
    case "rim": // gunmetal alloy
      m = new THREE.MeshStandardMaterial({ color: 0x8a9099, metalness: 1, roughness: 0.28, envMapIntensity: 1.2 });
      break;
    case "disc":
      m = new THREE.MeshStandardMaterial({ color: 0x6c6f73, metalness: 0.9, roughness: 0.42 });
      break;
    case "tyre":
      m = new THREE.MeshStandardMaterial({ color: 0x141414, metalness: 0, roughness: 0.88 });
      break;
    case "trim": // satin black splitters, sills and diffuser
      m = new THREE.MeshStandardMaterial({ color: 0x0c0d0f, metalness: 0.1, roughness: 0.55 });
      break;
    case "blockers":
      m = new THREE.MeshStandardMaterial({ color: 0x050505, roughness: 1 });
      break;
    case "head": // the headlamp strips glow white
      m = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xf4f7ff, emissiveIntensity: 2.2, roughness: 0.3 });
      break;
    case "lamp_cover": // clear lens over the headlamps
      m = new THREE.MeshPhysicalMaterial({ color: 0xffffff, metalness: 0, roughness: 0, transparent: true, opacity: 0.22, clearcoat: 1, envMapIntensity: 1.5, depthWrite: false });
      break;
    case "tail_cover": // red lens over the tail lamps
      m = new THREE.MeshPhysicalMaterial({ color: 0x9a0a12, metalness: 0, roughness: 0.05, transparent: true, opacity: 0.55, clearcoat: 1, depthWrite: false });
      break;
  }
  if (m) SHARED.set(role, m);
  return m;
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
      // the driver's colour under a clear coat, so the body reads as painted metal
      mats.paint ??= new THREE.MeshPhysicalMaterial({
        color: look.paint,
        metalness: 0.45,
        roughness: 0.32,
        clearcoat: 1,
        clearcoatRoughness: 0.04,
        envMapIntensity: 1.3,
      });
      out = mats.paint;
    } else if (name.startsWith("brake")) {
      mats.brake ??= new THREE.MeshStandardMaterial({ color: 0x5a0610, emissive: 0xff1430, emissiveIntensity: 1, roughness: 0.25 });
      out = mats.brake;
    } else if (name.startsWith("caliper")) {
      out = new THREE.MeshStandardMaterial({ color: look.caliper ?? 0xc8102e, roughness: 0.35, metalness: 0.2 });
    } else {
      out = shared(name) ?? m;
    }
    own.set(m, out);
    return out;
  };
  car.traverse((o) => {
    const mesh = o as THREE.Mesh;
    if (!mesh.isMesh) return;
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

  // measured before the detail kit goes on (the kit's splitter and diffuser stick out a little)
  const box = new THREE.Box3().setFromObject(car);
  // detail kit: tail bar, diffuser, exhausts, plate, vents, splitter, grille, mirrors (carKit.ts); the tail
  // lamps' glow spots sit on its light bar
  addKit(root, { paint, brake, chrome: shared("chrome")!, glass: shared("glass")! });
  const lamps = KIT_LAMPS.map((v) => v.clone());

  const hl = (box.max.z - box.min.z) / 2;
  const hw = (box.max.x - box.min.x) / 2;
  root.add(contactShadow(hl, hw));
  return { root, steer, wheels, brake, paint, shape: { ...shapeOf(look.body), wr: wr || shapeOf(look.body).wr }, lamps };
}
