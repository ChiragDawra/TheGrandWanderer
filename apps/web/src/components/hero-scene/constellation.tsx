"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

/**
 * "Wanderer constellation" — the §3.1 hero WebGL accent.
 * ~2200 points on a noise-drifted field with hairline constellation lines.
 * The cursor is a gravity well: nearby stars gather, lift, and take the
 * amber accent. Scroll fades and parallaxes the scene out in sync with the
 * hero's GSAP scrub. All programmatic — no textures, no models.
 */

const COUNT = 2200;
const SPREAD_X = 30;
const SPREAD_Y = 16;
const LINK_DIST = 1.35;
const MAX_LINKS = 1900;

/** Shared GLSL: value noise + the exact displacement both shaders apply,
    so line endpoints always track their stars. */
const GLSL_COMMON = /* glsl */ `
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uFade;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }
  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  vec3 displaced(vec3 p, float rnd) {
    // slow airstream drift
    float t = uTime * 0.06;
    p.x += (vnoise(p.yz * 0.35 + t) - 0.5) * 1.6;
    p.y += (vnoise(p.xz * 0.35 - t) - 0.5) * 1.2;
    p.z += sin(uTime * 0.4 * rnd + rnd * 6.2831) * 0.18;

    // cursor gravity well: gather and lift
    vec2 toMouse = uMouse - p.xy;
    float d = length(toMouse);
    float pull = smoothstep(4.5, 0.0, d);
    p.xy += normalize(toMouse + 0.0001) * pull * 1.1;
    p.z += pull * 1.4;
    return p;
  }

  float influenceAt(vec3 p) {
    return smoothstep(4.5, 0.0, length(uMouse - p.xy));
  }
`;

const pointsVert = /* glsl */ `
  ${GLSL_COMMON}
  uniform float uPixelRatio;
  attribute float aRandom;
  varying float vInfluence;
  varying float vTwinkle;

  void main() {
    vec3 p = displaced(position, aRandom);
    vInfluence = influenceAt(p);
    vTwinkle = 0.65 + 0.35 * sin(uTime * (0.6 + aRandom * 1.8) + aRandom * 40.0);

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    float size = (1.1 + aRandom * 1.7) * (1.0 + vInfluence * 1.6);
    gl_PointSize = size * uPixelRatio * (10.0 / -mv.z);
  }
`;

const pointsFrag = /* glsl */ `
  precision highp float;
  uniform float uFade;
  uniform vec3 uColorBase;
  uniform vec3 uColorAccent;
  varying float vInfluence;
  varying float vTwinkle;

  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    float disc = smoothstep(0.5, 0.12, d);
    if (disc < 0.01) discard;

    vec3 color = mix(uColorBase, uColorAccent, vInfluence * 0.65);
    float alpha = disc * vTwinkle * (0.38 + vInfluence * 0.62) * uFade;
    gl_FragColor = vec4(color, alpha);
  }
`;

const linesVert = /* glsl */ `
  ${GLSL_COMMON}
  attribute float aRandom;
  varying float vInfluence;

  void main() {
    vec3 p = displaced(position, aRandom);
    vInfluence = influenceAt(p);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`;

const linesFrag = /* glsl */ `
  precision highp float;
  uniform float uFade;
  uniform vec3 uColorBase;
  uniform vec3 uColorAccent;
  varying float vInfluence;

  void main() {
    vec3 color = mix(uColorBase, uColorAccent, vInfluence * 0.5);
    float alpha = (0.05 + vInfluence * 0.22) * uFade;
    gl_FragColor = vec4(color, alpha);
  }
`;

function buildField() {
  const positions = new Float32Array(COUNT * 3);
  const randoms = new Float32Array(COUNT);
  for (let i = 0; i < COUNT; i++) {
    positions[i * 3] = (Math.random() - 0.5) * SPREAD_X;
    positions[i * 3 + 1] = (Math.random() - 0.5) * SPREAD_Y;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 4;
    randoms[i] = Math.random();
  }

  // Spatial-hash neighbor search for constellation links (O(n), not O(n²)).
  const cell = LINK_DIST;
  const grid = new Map<string, number[]>();
  const keyOf = (x: number, y: number) => `${Math.floor(x / cell)},${Math.floor(y / cell)}`;
  for (let i = 0; i < COUNT; i++) {
    const k = keyOf(positions[i * 3]!, positions[i * 3 + 1]!);
    (grid.get(k) ?? grid.set(k, []).get(k)!).push(i);
  }
  const linkPositions: number[] = [];
  const linkRandoms: number[] = [];
  let links = 0;
  outer: for (let i = 0; i < COUNT; i++) {
    const x = positions[i * 3]!;
    const y = positions[i * 3 + 1]!;
    const cx = Math.floor(x / cell);
    const cy = Math.floor(y / cell);
    for (let gx = cx - 1; gx <= cx + 1; gx++) {
      for (let gy = cy - 1; gy <= cy + 1; gy++) {
        for (const j of grid.get(`${gx},${gy}`) ?? []) {
          if (j <= i) continue;
          const dx = x - positions[j * 3]!;
          const dy = y - positions[j * 3 + 1]!;
          const dz = positions[i * 3 + 2]! - positions[j * 3 + 2]!;
          if (dx * dx + dy * dy + dz * dz < LINK_DIST * LINK_DIST) {
            linkPositions.push(
              x, y, positions[i * 3 + 2]!,
              positions[j * 3]!, positions[j * 3 + 1]!, positions[j * 3 + 2]!
            );
            linkRandoms.push(randoms[i]!, randoms[j]!);
            if (++links >= MAX_LINKS) break outer;
          }
        }
      }
    }
  }

  return {
    positions,
    randoms,
    linkPositions: new Float32Array(linkPositions),
    linkRandoms: new Float32Array(linkRandoms),
  };
}

function Field() {
  const { viewport, camera } = useThree();
  // Canvas is pointer-events:none, so R3F's own pointer never updates —
  // track the window instead. Until the first real move, the well idles in
  // the right-side whitespace instead of behind the headline.
  const pointerNdc = useRef({ x: 0.45, y: 0.1, moved: false });
  const mouseTarget = useRef(new THREE.Vector2(6, 0.9));
  const groupRef = useRef<THREE.Group>(null);

  const field = useMemo(buildField, []);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointerNdc.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerNdc.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
      pointerNdc.current.moved = true;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 3.5) },
      uFade: { value: 1 },
      uPixelRatio: { value: Math.min(window.devicePixelRatio, 1.5) },
      uColorBase: { value: new THREE.Color("#55648a") },
      uColorAccent: { value: new THREE.Color("#e8a945") },
    }),
    []
  );

  useFrame((_state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    uniforms.uTime.value += delta;

    const v = viewport.getCurrentViewport(camera, [0, 0, 0]);
    const ptr = pointerNdc.current;
    mouseTarget.current.set(ptr.x * (v.width / 2), ptr.y * (v.height / 2));
    uniforms.uMouse.value.lerp(mouseTarget.current, Math.min(1, delta * 4.5));

    // scroll: fade + drift in sync with the hero scrub
    const progress = Math.min(1, window.scrollY / window.innerHeight);
    uniforms.uFade.value = 1 - progress * 0.95;
    if (groupRef.current) {
      groupRef.current.position.y = progress * 3.2;
      groupRef.current.rotation.x = pointerNdc.current.y * -0.035;
      groupRef.current.rotation.y = pointerNdc.current.x * 0.05;
    }
  });

  return (
    <group ref={groupRef}>
      <points frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[field.positions, 3]} />
          <bufferAttribute attach="attributes-aRandom" args={[field.randoms, 1]} />
        </bufferGeometry>
        <shaderMaterial
          vertexShader={pointsVert}
          fragmentShader={pointsFrag}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
      <lineSegments frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[field.linkPositions, 3]} />
          <bufferAttribute attach="attributes-aRandom" args={[field.linkRandoms, 1]} />
        </bufferGeometry>
        <shaderMaterial
          vertexShader={linesVert}
          fragmentShader={linesFrag}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>
    </group>
  );
}

function Driver({ active }: { active: boolean }) {
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => {
    if (!active) return;
    let raf: number;
    const loop = () => {
      invalidate();
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [active, invalidate]);
  return null;
}

export default function Constellation({ active }: { active: boolean }) {
  return (
    <Canvas
      frameloop="demand"
      camera={{ position: [0, 0, 11], fov: 55 }}
      dpr={[1, 1.5]}
      gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
      style={{ pointerEvents: "none" }}
    >
      <Driver active={active} />
      <Field />
    </Canvas>
  );
}
