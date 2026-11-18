"use client";

import { releaseGL } from "@/games/shared/gl";
import { useEffect, useRef, useState } from "react";
import { Mesh, MeshBasicMaterial, PerspectiveCamera, Scene, SphereGeometry, SRGBColorSpace, CanvasTexture, Vector3, WebGLRenderer, MathUtils } from "three";

/**
 * A room you can look round: one equirectangular Blender render (the camera stands in the middle of the room) on the
 * inside of a sphere. Spots and state layers are rectangles in % of that picture (x = longitude, 50 = straight ahead
 * of the render camera; y = latitude, 0 = straight up), so the same numbers serve the picture and the taps.
 * Drag to look round, pinch or wheel to zoom, tap a spot. It only draws when something moved.
 */
export type PanoSpot = { r: number[]; key: string; hot?: boolean; label: string };
export type PanoLayer = { img: string; r: number[] };
type Props = {
  src: string;
  layers: PanoLayer[];
  spots: PanoSpot[];
  onSpot: (key: string, fly: (done: () => void) => void) => void;
  look: { yaw: number; pitch: number; fov: number };
  onLook: (l: { yaw: number; pitch: number; fov: number }) => void;
  className?: string;
  glintClass?: string;
  hotClass?: string;
  onReady?: () => void;
};

const R = 50;
// longitude/latitude (degrees) of a point in the picture, and back
const dirOf = (u: number, v: number) => {
  const phi = u * Math.PI * 2;
  const th = v * Math.PI;
  return new Vector3(Math.cos(phi) * Math.sin(th), Math.cos(th), Math.sin(phi) * Math.sin(th));
};
const uvOf = (d: Vector3) => {
  let phi = Math.atan2(d.z, d.x);
  if (phi < 0) phi += Math.PI * 2;
  return [phi / (Math.PI * 2), Math.acos(MathUtils.clamp(d.y, -1, 1)) / Math.PI];
};
const inRect = (u: number, v: number, r: number[]) => {
  const x = u * 100;
  const y = v * 100;
  if (y < r[1] || y > r[1] + r[3]) return false;
  return (x >= r[0] && x <= r[0] + r[2]) || (x + 100 >= r[0] && x + 100 <= r[0] + r[2]);
};
const centre = (r: number[]) => dirOf(((r[0] + r[2] / 2) % 100) / 100, (r[1] + r[3] / 2) / 100);
/** The vertical field of view for a horizontal one on this screen (kept between 50° and 96°). */
const vfovFor = (hfov: number, aspect: number) => MathUtils.clamp(MathUtils.radToDeg(2 * Math.atan(Math.tan(MathUtils.degToRad(hfov) / 2) / aspect)), 50, 96);

export function Pano({ src, layers, spots, onSpot, look, onLook, className, glintClass, hotClass, onReady }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const glints = useRef<HTMLDivElement>(null);
  const api = useRef<{ setLayers: (l: PanoLayer[]) => void; setSpots: (s: PanoSpot[]) => void; fly: (key: string, done: () => void) => void } | null>(null);
  const spotsRef = useRef(spots);
  spotsRef.current = spots;
  const tapRef = useRef(onSpot);
  const flyTo = (key: string) => (done: () => void) => (api.current ? api.current.fly(key, done) : done());
  tapRef.current = onSpot;
  const lookRef = useRef(onLook);
  lookRef.current = onLook;
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let renderer: WebGLRenderer;
    try {
      renderer = new WebGLRenderer({ antialias: false, powerPreference: "high-performance" });
    } catch {
      setFailed(true);
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = SRGBColorSpace;
    el.prepend(renderer.domElement);
    renderer.domElement.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none";
    const scene = new Scene();
    const cam = new PerspectiveCamera(70, 1, 0.1, 200);
    const geo = new SphereGeometry(R, 96, 48);
    geo.scale(-1, 1, 1);
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    // the texture is made once the picture's size is known (a texture never changes size after its first upload)
    let tex: CanvasTexture | null = null;
    const mat = new MeshBasicMaterial({ color: 0x000000 });
    scene.add(new Mesh(geo, mat));

    let yaw = look.yaw;
    let pitch = look.pitch;
    let hfov = look.fov;
    let vy = 0;
    let vp = 0;
    let dirty = true;
    let dead = false;
    let raf = 0;
    let fly0 = hfov;
    const pts = new Map<number, { x: number; y: number }>();
    let dragging = false;
    let down = { x: 0, y: 0, t: 0, moved: 0 };
    let fly: null | { t0: number; y0: number; p0: number; f0: number; y1: number; p1: number; f1: number; done: () => void } = null;

    // the picture with its state layers painted in
    const base = new Image();
    let layerImgs: { im: HTMLImageElement; r: number[] }[] = [];
    let want: PanoLayer[] = [];
    const paint = () => {
      if (!ctx || !base.naturalWidth) return;
      const max = Math.min(renderer.capabilities.maxTextureSize, 8192);
      const w = Math.min(base.naturalWidth, max);
      const h = Math.round((w * base.naturalHeight) / base.naturalWidth);
      if (!tex || canvas.width !== w) {
        canvas.width = w;
        canvas.height = h;
        tex?.dispose();
        tex = new CanvasTexture(canvas);
        tex.colorSpace = SRGBColorSpace;
        tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
        mat.map = tex;
        mat.color.set(0xffffff);
        mat.needsUpdate = true;
      }
      ctx.drawImage(base, 0, 0, w, h);
      for (const L of layerImgs) if (L.im.complete && L.im.naturalWidth) ctx.drawImage(L.im, (L.r[0] / 100) * w, (L.r[1] / 100) * h, (L.r[2] / 100) * w, (L.r[3] / 100) * h);
      tex.needsUpdate = true;
      dirty = true;
    };
    const setLayers = (ls: PanoLayer[]) => {
      want = ls;
      const key = ls.map((l) => l.img).join("|");
      layerImgs = ls.map((l) => {
        const im = new Image();
        im.decoding = "async";
        im.onload = () => {
          if (want.map((x) => x.img).join("|") === key) paint();
        };
        im.src = l.img;
        return { im, r: l.r };
      });
      paint();
    };
    base.decoding = "async";
    base.onload = () => {
      paint();
      onReady?.();
    };
    base.onerror = () => setFailed(true);
    base.src = src;
    setLayers(layers);

    // the screen
    const size = () => {
      const w = el.clientWidth || 1;
      const h = el.clientHeight || 1;
      renderer.setSize(w, h, false);
      cam.aspect = w / h;
      dirty = true;
    };
    const ro = new ResizeObserver(size);
    ro.observe(el);
    size();

    // where the camera looks; the yaw is the picture's longitude in degrees (0 = the render camera's forward)
    const aim = () => {
      pitch = MathUtils.clamp(pitch, -80, 80);
      yaw = ((yaw % 360) + 360) % 360;
      const d = dirOf(0.5 + yaw / 360, 0.5 - pitch / 180);
      cam.fov = vfovFor(hfov, cam.aspect);
      cam.updateProjectionMatrix();
      cam.lookAt(d);
    };
    const place = () => {
      const g = glints.current;
      if (!g) return;
      const kids = g.children;
      const list = spotsRef.current;
      const w = el.clientWidth;
      const h = el.clientHeight;
      for (let i = 0; i < kids.length; i++) {
        const k = kids[i] as HTMLElement;
        const sp = list[i];
        if (!sp) {
          k.style.display = "none";
          continue;
        }
        const p = centre(sp.r).multiplyScalar(R).project(cam);
        if (p.z > 1 || Math.abs(p.x) > 1.1 || Math.abs(p.y) > 1.1) {
          k.style.display = "none";
          continue;
        }
        k.style.display = "";
        k.style.transform = `translate(${((p.x + 1) / 2) * w}px, ${((1 - p.y) / 2) * h}px)`;
      }
    };
    const frame = (t: number) => {
      if (dead) return;
      raf = requestAnimationFrame(frame);
      if (fly) {
        const k = Math.min(1, (t - fly.t0) / 420);
        const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
        let dy = fly.y1 - fly.y0;
        if (dy > 180) dy -= 360;
        if (dy < -180) dy += 360;
        yaw = fly.y0 + dy * e;
        pitch = fly.p0 + (fly.p1 - fly.p0) * e;
        hfov = fly.f0 + (fly.f1 - fly.f0) * e;
        dirty = true;
        if (k >= 1) {
          const done = fly.done;
          fly = null;
          hfov = fly0;
          done();
        }
      } else if (!dragging && (Math.abs(vy) > 0.01 || Math.abs(vp) > 0.01)) {
        yaw += vy;
        pitch += vp;
        vy *= 0.9;
        vp *= 0.9;
        dirty = true;
      }
      if (!dirty) return;
      dirty = false;
      aim();
      renderer.render(scene, cam);
      place();
    };
    raf = requestAnimationFrame(frame);

    // looking round: drag, pinch, wheel; a short tap picks a spot
    let pinch0 = 0;
    let fov0 = hfov;
    const saveLook = () => lookRef.current({ yaw, pitch, fov: hfov });
    const cv = renderer.domElement;
    const degPerPx = () => cam.fov / (el.clientHeight || 1);
    const onDown = (ev: PointerEvent) => {
      if (fly) return;
      cv.setPointerCapture(ev.pointerId);
      pts.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
      if (pts.size === 1) {
        dragging = true;
        vy = vp = 0;
        down = { x: ev.clientX, y: ev.clientY, t: performance.now(), moved: 0 };
      } else if (pts.size === 2) {
        const [a, b] = [...pts.values()];
        pinch0 = Math.hypot(a.x - b.x, a.y - b.y);
        fov0 = hfov;
        down.moved = 99;
      }
    };
    const onMove = (ev: PointerEvent) => {
      const p = pts.get(ev.pointerId);
      if (!p) return;
      const dx = ev.clientX - p.x;
      const dy = ev.clientY - p.y;
      p.x = ev.clientX;
      p.y = ev.clientY;
      if (pts.size === 2) {
        const [a, b] = [...pts.values()];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (pinch0 > 0) hfov = MathUtils.clamp((fov0 * pinch0) / Math.max(1, d), 38, 110);
        dirty = true;
        return;
      }
      down.moved += Math.abs(dx) + Math.abs(dy);
      const k = degPerPx();
      yaw -= dx * k;
      pitch += dy * k;
      vy = -dx * k * 0.6;
      vp = dy * k * 0.6;
      dirty = true;
    };
    const onUp = (ev: PointerEvent) => {
      if (!pts.has(ev.pointerId)) return;
      pts.delete(ev.pointerId);
      if (pts.size === 1) {
        // a finger lifted from a pinch: carry on dragging with the other
        return;
      }
      dragging = false;
      if (performance.now() - down.t > 140) {
        vy *= 0.5;
        vp *= 0.5;
      }
      saveLook();
      if (down.moved < 10 && performance.now() - down.t < 500) {
        vy = vp = 0;
        const rect = cv.getBoundingClientRect();
        const nx = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
        const ny = -(((ev.clientY - rect.top) / rect.height) * 2 - 1);
        const d = new Vector3(nx, ny, 0.5).unproject(cam).normalize();
        const [u, v] = uvOf(d);
        // smallest spot under the finger wins (a lock on a desk beats the desk)
        const hits = spotsRef.current.filter((s) => inRect(u, v, s.r)).sort((a, b) => a.r[2] * a.r[3] - b.r[2] * b.r[3]);
        if (hits[0]) tapRef.current(hits[0].key, flyTo(hits[0].key));
      }
    };
    const onWheel = (ev: WheelEvent) => {
      ev.preventDefault();
      hfov = MathUtils.clamp(hfov * Math.exp(ev.deltaY * 0.001), 38, 110);
      dirty = true;
      saveLook();
    };
    const onKey = (ev: KeyboardEvent) => {
      if ((ev.target as HTMLElement)?.closest?.("input,textarea")) return;
      if (ev.key === "ArrowLeft") yaw -= 15;
      else if (ev.key === "ArrowRight") yaw += 15;
      else if (ev.key === "ArrowUp") pitch += 10;
      else if (ev.key === "ArrowDown") pitch -= 10;
      else return;
      dirty = true;
      saveLook();
    };
    cv.addEventListener("pointerdown", onDown);
    cv.addEventListener("pointermove", onMove);
    cv.addEventListener("pointerup", onUp);
    cv.addEventListener("pointercancel", onUp);
    cv.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKey);

    api.current = {
      setLayers,
      setSpots: () => {
        dirty = true;
      },
      fly: (key, done) => {
        const sp = spotsRef.current.find((s) => s.key === key);
        if (!sp) return done();
        const c = centre(sp.r);
        const [u, v] = uvOf(c);
        fly0 = hfov;
        fly = { t0: performance.now(), y0: yaw, p0: pitch, f0: hfov, y1: (u - 0.5) * 360, p1: (0.5 - v) * 180, f1: Math.max(30, hfov * 0.55), done };
      },
    };
    return () => {
      dead = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("keydown", onKey);
      cv.removeEventListener("wheel", onWheel);
      geo.dispose();
      mat.dispose();
      tex?.dispose();
      cv.remove();
      releaseGL(renderer);
      api.current = null;
    };
    // the picture is fixed for this room; layers and spots update through api
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src]);

  const layerKey = layers.map((l) => l.img).join("|");
  useEffect(() => {
    api.current?.setLayers(layers);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [layerKey]);
  useEffect(() => {
    api.current?.setSpots(spots);
  }, [spots]);

  return (
    <div ref={host} className={className} data-pano="" data-failed={failed ? "" : undefined}>
      <div ref={glints} aria-hidden="true" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        {spots.map((s) => (
          <span key={s.key} style={{ position: "absolute", left: 0, top: 0, width: 0, height: 0, display: "none" }}>
            <span className={`${glintClass ?? ""} ${s.hot ? (hotClass ?? "") : ""}`} />
          </span>
        ))}
      </div>
      {/* screen readers and keyboards: the same spots as buttons */}
      <div style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>
        {spots.map((s) => (
          <button key={s.key} type="button" data-spot={s.key} onClick={() => tapRef.current(s.key, flyTo(s.key))}>
            {s.label}
          </button>
        ))}
      </div>
    </div>
  );
}
