"use client";

import { useEffect, useMemo, useRef, type MutableRefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Hover-distortion quad for a project card's screenshot slot. The slot
 * visual (panel gradient + monogram — later a real screenshot texture) is
 * painted to a CanvasTexture and warped on hover: noise displacement,
 * RGB split, and a faint amber warmth trailing the pointer.
 */

const vert = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const frag = /* glsl */ `
  precision highp float;
  uniform sampler2D uMap;
  uniform float uHover;
  uniform float uTime;
  uniform vec2 uPointer;
  varying vec2 vUv;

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

  void main() {
    vec2 uv = vUv;
    float h = uHover;

    float n1 = vnoise(uv * 5.0 + vec2(0.0, uTime * 0.5));
    float n2 = vnoise(uv * 7.0 - vec2(uTime * 0.4, 0.0));
    vec2 disp = (vec2(n1, n2) - 0.5) * 0.09 * h;

    vec2 toPtr = uv - uPointer;
    float pd = length(toPtr);
    disp -= normalize(toPtr + 0.0001) * 0.05 * h * smoothstep(0.45, 0.0, pd);

    float split = h * (0.008 + 0.02 * smoothstep(0.4, 0.0, pd));
    float r = texture2D(uMap, uv + disp + vec2(split, 0.0)).r;
    float g = texture2D(uMap, uv + disp).g;
    float b = texture2D(uMap, uv + disp - vec2(split, 0.0)).b;

    vec3 col = vec3(r, g, b);
    col += vec3(0.91, 0.66, 0.27) * 0.05 * h * smoothstep(0.5, 0.0, pd);
    gl_FragColor = vec4(col, 1.0);
  }
`;

function paintSlotTexture(title: string): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 640;
  c.height = 400;
  const ctx = c.getContext("2d")!;
  const texture = new THREE.CanvasTexture(c);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = texture.wrapT = THREE.MirroredRepeatWrapping;

  const draw = () => {
    ctx.fillStyle = "#111827";
    ctx.fillRect(0, 0, 640, 400);
    const glow = ctx.createRadialGradient(320, 0, 0, 320, 0, 430);
    glow.addColorStop(0, "rgba(31, 41, 55, 0.85)");
    glow.addColorStop(1, "rgba(17, 24, 39, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, 640, 400);
    ctx.fillStyle = "rgba(156, 163, 175, 0.30)";
    ctx.font = "600 200px 'Clash Display', 'Inter', sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(title.charAt(0), 320, 205);
    texture.needsUpdate = true;
  };

  draw();
  document.fonts?.load("600 200px 'Clash Display'").then(draw).catch(() => {});
  return texture;
}

/** frameloop="demand" + explicit invalidation: the rAF loop only requests
    frames while animating — immune to frameloop-prop reactivity issues. */
function Driver({ animatingRef }: { animatingRef: MutableRefObject<boolean> }) {
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => {
    let raf: number;
    const loop = () => {
      if (animatingRef.current) invalidate();
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [animatingRef, invalidate]);
  return null;
}

function Quad({
  title,
  hoverRef,
  pointerRef,
}: {
  title: string;
  hoverRef: MutableRefObject<boolean>;
  pointerRef: MutableRefObject<THREE.Vector2>;
}) {
  const { viewport } = useThree();
  const texture = useMemo(() => paintSlotTexture(title), [title]);
  useEffect(() => () => texture.dispose(), [texture]);

  const uniforms = useMemo(
    () => ({
      uMap: { value: texture },
      uHover: { value: 0 },
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2(0.5, 0.5) },
    }),
    [texture]
  );

  useFrame((_state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05); // clamp resume-after-pause spikes
    uniforms.uTime.value += delta;
    document.body.setAttribute("data-dbg-frames", String((Number(document.body.getAttribute("data-dbg-frames")) || 0) + 1));
    document.body.setAttribute("data-dbg-hover", uniforms.uHover.value.toFixed(2));
    const target = hoverRef.current ? 1 : 0;
    uniforms.uHover.value += (target - uniforms.uHover.value) * Math.min(1, delta * 6);
    uniforms.uPointer.value.lerp(pointerRef.current, Math.min(1, delta * 9));
  });

  return (
    <mesh scale={[viewport.width, viewport.height, 1]}>
      <planeGeometry args={[1, 1]} />
      <shaderMaterial vertexShader={vert} fragmentShader={frag} uniforms={uniforms} />
    </mesh>
  );
}

export default function DistortionScene({
  title,
  cardEl,
  wrapEl,
}: {
  title: string;
  cardEl: Element;
  wrapEl: HTMLElement;
}) {
  const hoverRef = useRef(false);
  const pointerRef = useRef(new THREE.Vector2(0.5, 0.5));
  const animatingRef = useRef(true);

  useEffect(() => {
    let settle: ReturnType<typeof setTimeout> | undefined;
    const enter = () => {
      hoverRef.current = true;
      clearTimeout(settle);
      animatingRef.current = true;
      cardEl.setAttribute("data-dbg-enter", "1");
    };
    const leave = () => {
      hoverRef.current = false;
      clearTimeout(settle);
      settle = setTimeout(() => (animatingRef.current = false), 900);
    };
    const move = (e: Event) => {
      const rect = wrapEl.getBoundingClientRect();
      const pe = e as PointerEvent;
      pointerRef.current.set(
        (pe.clientX - rect.left) / rect.width,
        1 - (pe.clientY - rect.top) / rect.height
      );
    };
    cardEl.addEventListener("pointerenter", enter);
    cardEl.addEventListener("pointerleave", leave);
    cardEl.addEventListener("pointermove", move, { passive: true });
    // settle after the mount frames render
    settle = setTimeout(() => {
      if (!hoverRef.current) animatingRef.current = false;
    }, 1000);
    return () => {
      clearTimeout(settle);
      cardEl.removeEventListener("pointerenter", enter);
      cardEl.removeEventListener("pointerleave", leave);
      cardEl.removeEventListener("pointermove", move);
    };
  }, [cardEl, wrapEl]);

  return (
    <Canvas
      frameloop="demand"
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 2], fov: 50 }}
      gl={{ antialias: false, alpha: false, powerPreference: "low-power" }}
      style={{ pointerEvents: "none" }}
    >
      <Driver animatingRef={animatingRef} />
      <Quad title={title} hoverRef={hoverRef} pointerRef={pointerRef} />
    </Canvas>
  );
}
