'use client';

/* WebGL current that runs along a rounded rectangle, colored by the color-current tokens. Adapted from React Bits' ElectricBorder (reactbits.dev). */

import './styles.css';

import { type HTMLAttributes, type ReactNode, useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import { useCurrent } from '@/shared/hooks/useCurrent';
import { clamp, nearestOn, pathOf, pointOn } from './path';
import { ARCS, BORDER_FRAGMENT, coreOf, link, PULSES, parseColor } from './shader';

const MARGIN = 64;
const PIXEL_BUDGET = 3e6;

export type ElectricBorderProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'> & {
  children?: ReactNode;
  speed?: number;
  chaos?: number;
  spread?: number;
  thickness?: number;
  strands?: number;
  glow?: number;
  intensity?: number;
  arcs?: number;
  flicker?: number;
  borderRadius?: number;
  offset?: number;
  active?: boolean;
  intro?: boolean;
  revealTime?: number;
  interactive?: boolean;
  cursorRadius?: number;
};

type Settings = {
  core: number[];
  glowColor: number[];
  speed: number;
  chaos: number;
  spread: number;
  thickness: number;
  strands: number;
  glow: number;
  intensity: number;
  arcs: number;
  flicker: number;
  borderRadius: number;
  offset: number;
  active: boolean;
  intro: boolean;
  revealTime: number;
  interactive: boolean;
  cursorRadius: number;
  light: boolean;
};

type Spark = {
  ax: number;
  ay: number;
  bx: number;
  by: number;
  bow: number;
  seed: number;
  born: number;
  life: number;
};

type Pulse = { s: number; born: number };

export function ElectricBorder({
  children,
  speed = 1,
  chaos = 0.5,
  spread = 0.6,
  thickness = 1.5,
  strands = 3,
  glow = 0.6,
  intensity = 0.8,
  arcs = 1,
  flicker = 0.5,
  borderRadius = 24,
  offset = 0,
  active = true,
  intro = true,
  revealTime = 0.9,
  interactive = true,
  cursorRadius = 90,
  className,
  style,
  ...rest
}: ElectricBorderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wakeRef = useRef<(() => void) | null>(null);
  const [generation, setGeneration] = useState(0);
  const current = useCurrent();

  const settings: Settings = {
    core: coreOf(parseColor(current.color)),
    glowColor: parseColor(current.glowColor),
    speed: Math.max(0, speed),
    chaos: clamp(chaos, 0, 2),
    spread: clamp(spread, 0, 2),
    thickness: Math.max(0.25, thickness),
    strands: clamp(Math.round(strands), 1, 6),
    glow: clamp(glow, 0, 3),
    intensity: Math.max(0, intensity),
    arcs: Math.max(0, arcs),
    flicker: clamp(flicker, 0, 1),
    borderRadius: Math.max(0, borderRadius),
    offset,
    active,
    intro,
    revealTime: Math.max(0.01, revealTime),
    interactive,
    cursorRadius: Math.max(1, cursorRadius),
    light: current.theme === 'light',
  };
  const settingsRef = useRef(settings);

  useEffect(() => {
    settingsRef.current = settings;
    wakeRef.current?.();
  });

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return undefined;

    const gl = canvas.getContext('webgl2', {
      alpha: true,
      premultipliedAlpha: true,
      antialias: false,
      depth: false,
      stencil: false,
    });
    const program = gl ? link(gl, BORDER_FRAGMENT) : null;
    if (!gl || !program) return undefined;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const vao = gl.createVertexArray();
    const arcEnds = new Float32Array(ARCS * 4);
    const arcShape = new Float32Array(ARCS * 4);
    const pulseData = new Float32Array(PULSES * 4);
    const size = { width: 1, height: 1, ratio: 1 };
    const pointer = { x: 0, y: 0, over: false, near: false };
    const hover = { x: 0, y: 0, vx: 0, vy: 0, power: 0 };
    const sparks: Spark[] = [];
    const pulses: Pulse[] = [];
    const first = settingsRef.current;
    let power = first.active && !(first.intro && !reduced && generation === 0) ? 1 : 0;
    let reveal = power;
    let wasActive = first.active;
    let ink = first.light ? 1 : 0;
    let path = pathOf(1, 1, 0, 0);
    let time = Math.random() * 100;
    let raf = 0;
    let last = 0;
    let visible = true;
    let pageVisible = document.visibilityState !== 'hidden';
    let lost = false;
    let resizePending = false;

    const applyResize = () => {
      const s = settingsRef.current;
      const width = Math.max(1, container.offsetWidth);
      const height = Math.max(1, container.offsetHeight);
      const canvasWidth = width + MARGIN * 2;
      const canvasHeight = height + MARGIN * 2;
      const ratio = Math.min(
        window.devicePixelRatio || 1,
        2,
        Math.sqrt(PIXEL_BUDGET / (canvasWidth * canvasHeight))
      );
      const pixelWidth = Math.max(1, Math.round(canvasWidth * ratio));
      const pixelHeight = Math.max(1, Math.round(canvasHeight * ratio));
      if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
        canvas.width = pixelWidth;
        canvas.height = pixelHeight;
      }
      canvas.style.width = `${canvasWidth}px`;
      canvas.style.height = `${canvasHeight}px`;
      Object.assign(size, { width, height, ratio: pixelWidth / canvasWidth });
      path = pathOf(width, height, s.borderRadius, s.offset);
    };

    const spawnArc = (now: number, near: number | null): Spark => {
      const span = Math.min(path.perimeter * 0.3, 60 + Math.random() * 90);
      const start = near ?? Math.random() * path.perimeter;
      const from = start - span * (0.2 + Math.random() * 0.6);
      const to = from + span;
      const a = pointOn(path, from);
      const b = pointOn(path, to);
      const mid = pointOn(path, (from + to) / 2);
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const length = Math.hypot(dx, dy) || 1;
      const side = (-dy / length) * mid.nx + (dx / length) * mid.ny;
      const bow = Math.min(MARGIN - 30, length * (0.14 + Math.random() * 0.16) + 5);
      return {
        ax: a.x,
        ay: a.y,
        bx: b.x,
        by: b.y,
        bow: side >= 0 ? bow : -bow,
        seed: 1 + Math.random() * 60,
        born: now,
        life: 0.35 + Math.random() * 0.45,
      };
    };

    const render = (s: Settings, heatPower: number) => {
      const u = program.uniforms;
      const width = size.width + MARGIN * 2;
      const height = size.height + MARGIN * 2;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      if (power <= 0.001 && !sparks.length) return;
      // biome-ignore lint/correctness/useHookAtTopLevel: WebGL useProgram, not a React hook.
      gl.useProgram(program.program);
      gl.uniform2f(u.uSize, width, height);
      gl.uniform1f(u.uRatio, size.ratio);
      gl.uniform2f(u.uCenter, width / 2, height / 2);
      gl.uniform2f(u.uHalf, path.hx, path.hy);
      gl.uniform1f(u.uRadius, path.r);
      gl.uniform3f(u.uParam, path.ax, path.ay, path.vr);
      gl.uniform1f(u.uPerimeter, path.perimeter);
      gl.uniform4f(
        u.uCells,
        Math.max(1, Math.round(path.perimeter / 75)),
        Math.max(2, Math.round(path.perimeter / 25)),
        Math.max(3, Math.round(path.perimeter / 9)),
        Math.max(4, Math.round(path.perimeter / 4))
      );
      gl.uniform2f(
        u.uSoft,
        Math.max(1, Math.round(path.perimeter / 150)),
        Math.max(1, Math.round(path.perimeter / 50))
      );
      gl.uniform1f(u.uTime, time);
      gl.uniform1f(u.uPower, power * power * (3 - 2 * power));
      gl.uniform1f(u.uReveal, reveal);
      gl.uniform3f(u.uHover, hover.x + MARGIN, hover.y + MARGIN, heatPower);
      gl.uniform1f(u.uHoverRadius, s.cursorRadius);
      gl.uniform4fv(u.uPulses, pulseData);
      gl.uniform3fv(u.uCore, s.core);
      gl.uniform3fv(u.uGlowColor, s.glowColor);
      gl.uniform1f(u.uIntensity, s.intensity);
      gl.uniform1f(u.uGlow, s.glow);
      gl.uniform1f(u.uThickness, s.thickness);
      gl.uniform1f(u.uStrands, s.strands);
      gl.uniform1f(u.uChaos, s.chaos);
      gl.uniform1f(u.uSpread, s.spread);
      gl.uniform1f(u.uFlicker, reduced ? 0 : s.flicker);
      gl.uniform1f(u.uInk, ink);
      gl.uniform4fv(u.uArcEnds, arcEnds);
      gl.uniform4fv(u.uArcShape, arcShape);
      gl.bindVertexArray(vao);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const frame = (now: number) => {
      raf = 0;
      if (resizePending) {
        resizePending = false;
        applyResize();
      }
      if (lost) return;
      const s = settingsRef.current;
      const dt = clamp((now - last) / 1000 || 0, 0, 0.05);
      last = Math.max(last, now);
      time += dt * s.speed * (reduced ? 0.2 : 1);

      if (s.active && !wasActive) reveal = 0;
      wasActive = s.active;
      const attack = Math.min(0.28, s.revealTime / 3);
      power += ((s.active ? 1 : 0) - power) * (1 - Math.exp(-dt / (s.active ? attack : 0.4)));
      if (s.active) reveal = reduced ? 1 : Math.min(1, reveal + dt / s.revealTime);
      ink += ((s.light ? 1 : 0) - ink) * (1 - Math.exp(-dt / 0.25));

      const engaged = s.interactive && pointer.near && s.active;
      if (engaged && hover.power < 0.01) {
        hover.x = pointer.x;
        hover.y = pointer.y;
        hover.vx = 0;
        hover.vy = 0;
      }
      hover.vx += ((pointer.x - hover.x) * 120 - hover.vx * 19) * dt;
      hover.vy += ((pointer.y - hover.y) * 120 - hover.vy * 19) * dt;
      hover.x += hover.vx * dt;
      hover.y += hover.vy * dt;
      hover.power +=
        ((engaged ? 1 : 0) - hover.power) * (1 - Math.exp(-dt / (engaged ? 0.3 : 0.55)));

      for (let index = sparks.length - 1; index >= 0; index--) {
        if (time - sparks[index].born > sparks[index].life) sparks.splice(index, 1);
      }
      if (!reduced && s.active && reveal >= 1 && s.arcs > 0 && sparks.length < ARCS) {
        const chance = dt * s.speed * s.arcs;
        if (Math.random() < chance * 5 * hover.power) {
          sparks.push(
            spawnArc(time, nearestOn(path, hover.x - size.width / 2, hover.y - size.height / 2))
          );
        } else if (Math.random() < chance * (0.6 + path.perimeter / 2400)) {
          sparks.push(spawnArc(time, null));
        }
      }
      const fit = power * power * (3 - 2 * power);
      for (let index = 0; index < ARCS; index++) {
        const o = index * 4;
        const spark = sparks[index];
        if (!spark) {
          arcShape[o + 1] = 0;
          continue;
        }
        const k = clamp((time - spark.born) / spark.life, 0, 1);
        arcEnds[o] = spark.ax + size.width / 2 + MARGIN;
        arcEnds[o + 1] = spark.ay + size.height / 2 + MARGIN;
        arcEnds[o + 2] = spark.bx + size.width / 2 + MARGIN;
        arcEnds[o + 3] = spark.by + size.height / 2 + MARGIN;
        arcShape[o] = spark.bow;
        arcShape[o + 1] = Math.sin(Math.PI * k) * fit;
        arcShape[o + 2] = spark.seed;
      }

      for (let index = pulses.length - 1; index >= 0; index--) {
        if (now - pulses[index].born > 2200) pulses.splice(index, 1);
      }
      for (let index = 0; index < PULSES; index++) {
        const o = index * 4;
        const pulse = pulses[index];
        if (!pulse) {
          pulseData[o + 2] = 0;
          continue;
        }
        pulseData[o] = pulse.s;
        pulseData[o + 1] = (now - pulse.born) / 1000;
        pulseData[o + 2] = 1;
      }

      render(s, hover.power * (s.interactive ? 1 : 0));

      const busy = power > 0.002 || s.active || sparks.length > 0;
      if (busy && visible && pageVisible) raf = requestAnimationFrame(frame);
    };

    const wake = () => {
      if (raf || lost || !visible || !pageVisible) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const resize = () => {
      resizePending = true;
      wake();
    };
    wakeRef.current = resize;

    const locate = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.over =
        pointer.x >= 0 && pointer.y >= 0 && pointer.x <= rect.width && pointer.y <= rect.height;
      pointer.near =
        pointer.x >= -MARGIN / 2 &&
        pointer.y >= -MARGIN / 2 &&
        pointer.x <= rect.width + MARGIN / 2 &&
        pointer.y <= rect.height + MARGIN / 2;
    };

    const onPointerMove = (event: PointerEvent) => {
      locate(event);
      if (pointer.near) wake();
    };

    const onPointerDown = (event: PointerEvent) => {
      locate(event);
      const s = settingsRef.current;
      if (!pointer.over || !s.interactive || !s.active || reduced) return;
      const along = nearestOn(path, pointer.x - size.width / 2, pointer.y - size.height / 2);
      pulses.push({ s: along, born: performance.now() });
      if (pulses.length > PULSES) pulses.shift();
      if (sparks.length < ARCS) sparks.push(spawnArc(time, along));
      wake();
    };

    const onLeave = () => {
      pointer.over = false;
      pointer.near = false;
    };

    const onLost = (event: Event) => {
      event.preventDefault();
      lost = true;
      cancelAnimationFrame(raf);
      raf = 0;
    };
    const onRestored = () => setGeneration((value) => value + 1);

    const onVisibility = () => {
      pageVisible = document.visibilityState !== 'hidden';
      wake();
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    canvas.addEventListener('webglcontextlost', onLost);
    canvas.addEventListener('webglcontextrestored', onRestored);
    document.addEventListener('visibilitychange', onVisibility);

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    const intersection = new IntersectionObserver((entries) => {
      visible = entries.some((entry) => entry.isIntersecting);
      wake();
    });
    intersection.observe(container);

    resize();

    return () => {
      cancelAnimationFrame(raf);
      wakeRef.current = null;
      resizeObserver.disconnect();
      intersection.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      document.removeEventListener('visibilitychange', onVisibility);
      canvas.removeEventListener('webglcontextlost', onLost);
      canvas.removeEventListener('webglcontextrestored', onRestored);
      if (!gl.isContextLost()) {
        gl.deleteVertexArray(vao);
        gl.deleteProgram(program.program);
      }
    };
  }, [generation]);

  return (
    <div
      {...rest}
      ref={containerRef}
      className={clsx('electric-border', className)}
      style={{ borderRadius, ...style }}
    >
      {children}
      <canvas
        ref={canvasRef}
        className="electric-border__canvas"
        style={{ top: -MARGIN, left: -MARGIN }}
        aria-hidden="true"
      />
    </div>
  );
}
