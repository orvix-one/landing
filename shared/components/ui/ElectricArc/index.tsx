'use client';

/* WebGL current between two points: a crackling source and, when there is a target, an arc that grows from the source to it. Shares its shader code with ElectricBorder. */

import { useEffect, useRef } from 'react';
import { useCurrent } from '@/shared/hooks/useCurrent';
import { clamp } from '../ElectricBorder/path';
import { ARC_FRAGMENT, ARCS, coreOf, link, parseColor } from '../ElectricBorder/shader';

export type Point = { x: number; y: number };

type Props = {
  source: Point;
  target: Point | null;
  className?: string;
};

const PIXEL_BUDGET = 2.5e6;
const GROW_MS = 220;
const CRACKLE = ARCS - 1;

type Filament = { angle: number; reach: number; born: number; life: number; seed: number };

export function ElectricArc({ source, target, className }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const current = useCurrent();
  const stateRef = useRef({ source, target, current });

  useEffect(() => {
    stateRef.current = { source, target, current };
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const gl = canvas?.getContext('webgl2', {
      alpha: true,
      premultipliedAlpha: true,
      antialias: false,
      depth: false,
      stencil: false,
    });
    const program = gl ? link(gl, ARC_FRAGMENT) : null;
    if (!canvas || !gl || !program) return undefined;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const vao = gl.createVertexArray();
    const arcEnds = new Float32Array(ARCS * 4);
    const arcShape = new Float32Array(ARCS * 4);
    const size = { width: 1, height: 1, ratio: 1 };
    const filaments: (Filament | null)[] = Array.from({ length: CRACKLE }, () => null);
    const arc = { to: null as Point | null, grownAt: 0, bow: 0, seed: 1, power: 0 };
    let time = Math.random() * 100;
    let presence = 0;
    let ink = stateRef.current.current.theme === 'light' ? 1 : 0;
    let last = performance.now();
    let raf = 0;

    const resize = () => {
      const width = Math.max(1, canvas.clientWidth);
      const height = Math.max(1, canvas.clientHeight);
      const ratio = Math.min(
        window.devicePixelRatio || 1,
        2,
        Math.sqrt(PIXEL_BUDGET / (width * height))
      );
      canvas.width = Math.max(1, Math.round(width * ratio));
      canvas.height = Math.max(1, Math.round(height * ratio));
      Object.assign(size, { width, height, ratio: canvas.width / width });
    };

    const spawn = (now: number): Filament => ({
      angle: Math.random() * Math.PI * 2,
      reach: 8 + Math.random() * 12,
      born: now,
      life: 60 + Math.random() * 90,
      seed: 1 + Math.random() * 60,
    });

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const { source: from, target: to, current: colors } = stateRef.current;
      const dt = clamp((now - last) / 1000, 0, 0.05);
      last = now;
      if (!reduced) time += dt;
      presence = Math.min(1, presence + dt / 0.25);
      ink += ((colors.theme === 'light' ? 1 : 0) - ink) * (1 - Math.exp(-dt / 0.25));

      if (to && (to.x !== arc.to?.x || to.y !== arc.to?.y)) {
        const length = Math.hypot(to.x - from.x, to.y - from.y);
        arc.to = to;
        arc.grownAt = now;
        arc.bow = (Math.random() < 0.5 ? -1 : 1) * Math.min(24, length * 0.08);
        arc.seed = 1 + Math.random() * 60;
      }
      arc.power += ((to ? 1 : 0) - arc.power) * (1 - Math.exp(-dt / (to ? 0.08 : 0.15)));
      if (arc.to) {
        const grow = reduced ? 1 : 1 - (1 - Math.min(1, (now - arc.grownAt) / GROW_MS)) ** 3;
        arcEnds.set(
          [
            from.x,
            from.y,
            from.x + (arc.to.x - from.x) * grow,
            from.y + (arc.to.y - from.y) * grow,
          ],
          0
        );
        arcShape.set([arc.bow, arc.power, arc.seed, 0], 0);
      }

      filaments.forEach((filament, index) => {
        const o = (index + 1) * 4;
        if (reduced) {
          arcShape[o + 1] = 0;
          return;
        }
        const live = filament && now - filament.born < filament.life ? filament : spawn(now);
        filaments[index] = live;
        const k = Math.sin(Math.PI * clamp((now - live.born) / live.life, 0, 1));
        arcEnds.set(
          [
            from.x,
            from.y,
            from.x + Math.cos(live.angle) * live.reach,
            from.y + Math.sin(live.angle) * live.reach,
          ],
          o
        );
        arcShape.set([2, k * presence, live.seed, 0], o);
      });

      const u = program.uniforms;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      // biome-ignore lint/correctness/useHookAtTopLevel: WebGL useProgram, not a React hook.
      gl.useProgram(program.program);
      gl.uniform2f(u.uSize, size.width, size.height);
      gl.uniform1f(u.uRatio, size.ratio);
      gl.uniform1f(u.uTime, time);
      gl.uniform3fv(u.uCore, coreOf(parseColor(colors.color)));
      gl.uniform3fv(u.uGlowColor, parseColor(colors.glowColor));
      gl.uniform1f(u.uIntensity, 1);
      gl.uniform1f(u.uGlow, 0.8);
      gl.uniform1f(u.uThickness, 1.4);
      gl.uniform1f(u.uChaos, 0.5);
      gl.uniform1f(u.uInk, ink);
      gl.uniform3f(u.uSource, from.x, from.y, presence);
      gl.uniform4fv(u.uArcEnds, arcEnds);
      gl.uniform4fv(u.uArcShape, arcShape);
      gl.bindVertexArray(vao);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    resize();
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      if (!gl.isContextLost()) {
        gl.deleteVertexArray(vao);
        gl.deleteProgram(program.program);
      }
    };
  }, []);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}
