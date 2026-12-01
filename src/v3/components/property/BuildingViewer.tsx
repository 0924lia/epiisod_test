import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import type { View } from './propertyData';

/** How visible the parts that aren't lit stay (0–1) */
const DIM = 0.12;
/** The warm glow on the lit parts */
const GLOW = new THREE.Color('#c9a46a');
const rad = (deg: number) => (deg * Math.PI) / 180;
const key = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, '');

/** Materials by name: glass shines, bronze is metal, planting stays matt, and so on */
function finish(m: THREE.MeshStandardMaterial) {
  const n = key(m.name);
  m.envMapIntensity = 1;
  const set = (roughness: number, metalness: number, envMapIntensity: number) =>
    Object.assign(m, { roughness, metalness, envMapIntensity });
  if (n.includes('windowglass')) set(0.06, 0.55, 1.8);
  else if (n.includes('photovoltaic')) set(0.22, 0.5, 1.5);
  else if (n.includes('bronze')) set(0.38, 0.85, 1.3);
  else if (n.includes('poolwater')) set(0.04, 0.1, 1.8);
  else if (n.includes('galvanised')) set(0.5, 0.7, 1.1);
  else if (n.includes('planting')) set(1, 0, 0.5);
  else if (n.includes('decktimber')) set(0.7, 0, 0.6);
  else set(0.9, 0, 0.55);
}

export type Callout = { title: string; text: string; image: string; anchor: [number, number, number] };

type Part = { mesh: THREE.Mesh; material: THREE.MeshStandardMaterial; base: number; shown: number; name: string };

/**
 * The building in 3D (from the earlier prototype's viewer): drag to look around. The camera
 * eases to `view`; the `parts` named are lit and the rest fade back; a callout card with a
 * leader line points at the amenity. Rendering pauses while `active` is false (off screen).
 */
export default function BuildingViewer({
  src,
  view,
  parts,
  callout,
  active = true,
  onLoaded,
}: {
  src: string;
  view: View;
  parts: string[];
  callout: Callout | null;
  active?: boolean;
  onLoaded?: () => void;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const leadRef = useRef<SVGSVGElement>(null);
  const live = useRef({ view, parts, active, callout });
  live.current = { view, parts, active, callout };
  const api = useRef<{ viewChanged: () => void } | null>(null);
  const loadedRef = useRef(onLoaded);
  loadedRef.current = onLoaded;

  useEffect(() => api.current?.viewChanged(), [view]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.95;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    host.appendChild(renderer.domElement);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.touchAction = 'pan-y';

    // A soft sky for reflections (not drawn: the card's sand shows behind the building)
    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const sky = new THREE.Scene();
    sky.add(
      new THREE.Mesh(
        new THREE.SphereGeometry(50, 32, 16),
        new THREE.ShaderMaterial({
          side: THREE.BackSide,
          depthWrite: false,
          uniforms: {
            top: { value: new THREE.Color('#5d93d8') },
            mid: { value: new THREE.Color('#bcd3ea') },
            low: { value: new THREE.Color('#e6dccb') },
          },
          vertexShader:
            'varying vec3 p; void main(){ p = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
          fragmentShader:
            'uniform vec3 top; uniform vec3 mid; uniform vec3 low; varying vec3 p; void main(){ float h = p.y; vec3 c = h > 0.0 ? mix(mid, top, pow(h, 0.6)) : mix(mid, low, pow(-h, 0.5)); gl_FragColor = vec4(c, 1.0); }',
        }),
      ),
    );
    const sun = new THREE.Mesh(new THREE.SphereGeometry(5, 16, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(14, 12, 9) }));
    sun.position.set(30, 38, 22);
    sky.add(sun);
    const env = pmrem.fromScene(sky, 0.02).texture;
    scene.environment = env;

    scene.add(new THREE.HemisphereLight(0xdbe8ff, 0xb9a98e, 0.55));
    const light = new THREE.DirectionalLight(0xfff1dc, 3.2);
    light.position.set(42, 70, 34);
    light.castShadow = true;
    light.shadow.mapSize.set(2048, 2048);
    Object.assign(light.shadow.camera, { left: -48, right: 48, top: 48, bottom: -48, near: 10, far: 220 });
    light.shadow.bias = -0.0004;
    light.shadow.normalBias = 0.06;
    light.shadow.radius = 3;
    scene.add(light);
    const fill = new THREE.DirectionalLight(0xcfdcff, 0.5);
    fill.position.set(-40, 26, -30);
    scene.add(fill);
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(220, 220), new THREE.ShadowMaterial({ opacity: 0.28 }));
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.52;
    ground.receiveShadow = true;
    scene.add(ground);

    const camera = new THREE.PerspectiveCamera(30, 1, 1, 600);
    const controls = new OrbitControls(camera, renderer.domElement);
    Object.assign(controls, { enablePan: false, enableZoom: false, enableDamping: true, dampingFactor: 0.08, rotateSpeed: 0.7 });
    controls.maxPolarAngle = rad(88);
    controls.minPolarAngle = rad(8);

    let bounds = new THREE.Sphere(new THREE.Vector3(0, 17, 0), 34);
    const meshes: Part[] = [];
    let dragged = false;
    let fit = 100;
    const goal = { target: new THREE.Vector3(), az: 0, el: 0, dist: 100 };
    const aim = () => {
      const v = live.current.view;
      goal.target.set(...v.target);
      goal.az = rad(v.azimuth);
      goal.el = rad(v.elevation);
      goal.dist = fit * v.distance;
    };
    const resize = () => {
      const w = host.clientWidth || 1;
      const h = host.clientHeight || 1;
      renderer.setSize(w, h, false);
      renderer.domElement.style.width = '100%';
      renderer.domElement.style.height = '100%';
      camera.aspect = w / h;
      const half = rad(camera.fov) / 2;
      const halfW = Math.atan(Math.tan(half) * camera.aspect);
      fit = (bounds.radius / Math.sin(Math.min(half, halfW))) * 0.92;
      camera.updateProjectionMatrix();
      aim();
    };
    const place = (t: THREE.Vector3, az: number, el: number, d: number) => {
      camera.position.set(t.x + d * Math.cos(el) * Math.sin(az), t.y + d * Math.sin(el), t.z + d * Math.cos(el) * Math.cos(az));
      controls.target.copy(t);
    };
    api.current = {
      viewChanged: () => {
        dragged = false;
        aim();
      },
    };
    controls.addEventListener('start', () => {
      dragged = true;
    });

    // The camera eases towards the goal (and starts a little round to the side)
    const cam = { target: new THREE.Vector3(), az: 0, el: 0, dist: 100 };
    let first = true;
    const point = new THREE.Vector3();
    let sideX: 'left' | 'right' | null = null;
    let sideY: 'above' | 'below' | null = null;
    let calloutTitle = '';

    const drawCallout = () => {
      const card = cardRef.current;
      const lead = leadRef.current;
      if (!card || !lead) return;
      const c = live.current.callout;
      if (!c) {
        card.style.opacity = '0';
        lead.style.opacity = '0';
        return;
      }
      const w = host.clientWidth;
      const h = host.clientHeight;
      point.set(...c.anchor).project(camera);
      const x = ((point.x + 1) / 2) * w;
      const y = ((1 - point.y) / 2) * h;
      const cw = card.offsetWidth;
      const ch = card.offsetHeight;
      const reach = 44;
      if (calloutTitle !== c.title) {
        calloutTitle = c.title;
        sideX = null;
        sideY = null;
      }
      // The card sits on the side with more room, and only swaps sides past a margin
      if (!sideX || (sideX === 'right' && x > w * 0.58) || (sideX === 'left' && x < w * 0.42)) sideX = x < w / 2 ? 'right' : 'left';
      if (!sideY || (sideY === 'below' && y > h * 0.58) || (sideY === 'above' && y < h * 0.42)) sideY = y > h / 2 ? 'above' : 'below';
      const right = sideX === 'right';
      const left = Math.min(Math.max(right ? x + reach : x - reach - cw, 16), w - cw - 16);
      // Clear of the Photos | 3D switch at the top and the links at the foot
      const top = Math.min(Math.max(sideY === 'above' ? y - 70 - ch : y + 70, 60), h - ch - 96);
      card.style.transform = `translate(${left}px, ${top}px)`;
      const edge = right ? left : left + cw;
      const mid = top + ch / 2;
      lead.setAttribute('width', String(w));
      lead.setAttribute('height', String(h));
      lead.querySelector('polyline')?.setAttribute('points', `${edge},${mid} ${x},${mid} ${x},${y}`);
      const dot = lead.querySelector('circle');
      dot?.setAttribute('cx', String(x));
      dot?.setAttribute('cy', String(y));
      card.style.opacity = '1';
      lead.style.opacity = '1';
    };

    let frame = 0;
    const tick = () => {
      frame = requestAnimationFrame(tick);
      if (!live.current.active) return;
      const ease = still ? 1 : 0.075;
      const lit = live.current.parts.map(key);
      const all = lit.includes('');
      for (const m of meshes) {
        const on = all || lit.some((p) => m.name.includes(p));
        m.shown += ((on ? 1 : DIM) - m.shown) * (still ? 1 : 0.12);
        m.material.opacity = m.base * m.shown;
        m.mesh.castShadow = m.shown > 0.5;
        const solid = m.shown > 0.98 && m.base >= 1;
        if (m.material.transparent === solid) {
          m.material.transparent = !solid;
          m.material.needsUpdate = true;
        }
        m.material.depthWrite = m.shown > 0.5;
        m.material.emissive.copy(GLOW).multiplyScalar(!all && on ? 0.16 : 0);
      }
      if (!dragged) {
        if (first) {
          cam.target.copy(goal.target);
          cam.az = goal.az - rad(40);
          cam.el = goal.el;
          cam.dist = goal.dist * 1.15;
          first = false;
        }
        cam.target.lerp(goal.target, ease);
        cam.az += (goal.az - cam.az) * ease;
        cam.el += (goal.el - cam.el) * ease;
        cam.dist += (goal.dist - cam.dist) * ease;
        place(cam.target, cam.az, cam.el, cam.dist);
      } else {
        // Dragging: remember where the camera is, so a new view eases on from here
        cam.target.copy(controls.target);
        const d = camera.position.clone().sub(controls.target);
        cam.dist = d.length();
        cam.az = Math.atan2(d.x, d.z);
        cam.el = Math.asin(d.y / (cam.dist || 1));
      }
      controls.update();
      renderer.render(scene, camera);
      drawCallout();
    };

    let gone = false;
    new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).load(src, (gltf) => {
      if (gone) return;
      const model = gltf.scene;
      model.traverse((o) => {
        const mesh = o as THREE.Mesh;
        if (!mesh.isMesh) return;
        const material = (mesh.material as THREE.MeshStandardMaterial).clone();
        finish(material);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        mesh.material = material;
        meshes.push({ mesh, material, base: material.opacity, shown: 1, name: key(mesh.name || o.parent?.name || '') });
      });
      scene.add(model);
      bounds = new THREE.Box3().setFromObject(model).getBoundingSphere(new THREE.Sphere());
      resize();
      loadedRef.current?.();
    });

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);
    frame = requestAnimationFrame(tick);

    return () => {
      gone = true;
      cancelAnimationFrame(frame);
      ro.disconnect();
      controls.dispose();
      for (const m of meshes) m.material.dispose();
      env.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.domElement.remove();
      api.current = null;
    };
  }, [src]);

  return (
    <>
      <div ref={hostRef} className="v3-a3d__canvas" role="img" aria-label="3D model of the building: drag to look around" />
      <svg ref={leadRef} className="v3-a3d__lead" aria-hidden>
        <polyline fill="none" />
        <circle r="6" />
      </svg>
      <div ref={cardRef} className="v3-a3d__card" aria-hidden>
        {callout && (
          <div className="v3-a3d__card-in" key={callout.title}>
            <img src={callout.image} alt="" />
            <span className="v3-a3d__card-title">{callout.title}</span>
            <span className="v3-a3d__card-text">{callout.text}</span>
          </div>
        )}
      </div>
    </>
  );
}
