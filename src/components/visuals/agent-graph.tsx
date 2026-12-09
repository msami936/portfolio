"use client";

import { useEffect, useRef, useState } from "react";

type Topology = "centralized" | "p2p";

const N = 8;
const TAU = Math.PI * 2;

/** Node positions (normalised −1..1) for each topology. Node 0 is the orchestrator. */
function layouts() {
  const central: [number, number][] = [[0, 0]];
  for (let i = 1; i < N; i++) {
    const a = (i - 1) / (N - 1) * TAU - Math.PI / 2;
    central.push([Math.cos(a) * 0.74, Math.sin(a) * 0.74]);
  }
  const p2p: [number, number][] = [];
  for (let i = 0; i < N; i++) {
    const a = (i / N) * TAU - Math.PI / 2 + 0.2;
    const r = 0.62 + (i % 2 ? 0.1 : -0.02);
    p2p.push([Math.cos(a) * r, Math.sin(a) * r]);
  }
  return { central, p2p };
}

/** Every edge that exists in either topology, with its weight in each. */
function edges() {
  const map = new Map<string, { a: number; b: number; c: number; p: number }>();
  const key = (a: number, b: number) => (a < b ? `${a}-${b}` : `${b}-${a}`);
  const add = (a: number, b: number, which: "c" | "p") => {
    const k = key(a, b);
    const e = map.get(k) ?? { a: Math.min(a, b), b: Math.max(a, b), c: 0, p: 0 };
    e[which] = 1;
    map.set(k, e);
  };
  for (let i = 1; i < N; i++) add(0, i, "c");
  for (let i = 0; i < N; i++) {
    add(i, (i + 1) % N, "p");
    if (i % 2 === 0) add(i, (i + 3) % N, "p");
  }
  return [...map.values()];
}

/** Reads a theme colour token (hex) from CSS and returns "r,g,b". */
function rgbVar(name: string, fallback: string) {
  const hex = getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;
  const h = hex.replace("#", "");
  const n = parseInt(h.length === 3 ? h.split("").map((c) => c + c).join("") : h, 16);
  return `${(n >> 16) & 255},${(n >> 8) & 255},${n & 255}`;
}

function readPalette() {
  return {
    paper: rgbVar("--paper", "#eeece8"),
    mute: rgbVar("--paper-mute", "#8a8883"),
    node: rgbVar("--ink-900", "#0d0d10"),
    ember: rgbVar("--ember", "#ff8a4c"),
    emberSoft: rgbVar("--ember-soft", "#ffb48a"),
    signal: rgbVar("--signal", "#8fb3ff"),
    light: document.documentElement.dataset.theme === "light",
  };
}

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export function AgentGraph() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [topology, setTopology] = useState<Topology>("centralized");
  const [userChose, setUserChose] = useState(false);
  const target = useRef(0); // 0 = centralized, 1 = p2p
  const mix = useRef(0);

  useEffect(() => {
    target.current = topology === "p2p" ? 1 : 0;
  }, [topology]);

  // Auto-cycle between topologies until the visitor picks one.
  useEffect(() => {
    if (userChose || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setTopology((t) => (t === "centralized" ? "p2p" : "centralized")), 6500);
    return () => window.clearInterval(id);
  }, [userChose]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mono = getComputedStyle(canvas).getPropertyValue("--font-geist-mono").trim() || "ui-monospace, monospace";
    let pal = readPalette();
    const { central, p2p } = layouts();
    const E = edges();
    const phases = Array.from({ length: N }, (_, i) => i * 1.7);
    type Packet = { e: number; t: number; dir: 1 | -1; speed: number; hue: "ember" | "signal" };
    let packets: Packet[] = [];
    let w = 0, h = 0, dpr = 1, raf = 0, visible = true, last = performance.now(), clock = 0;

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const pos = (i: number, m: number): [number, number] => {
      const s = Math.min(w, h) * 0.44;
      const bob = reduce ? 0 : 0.018;
      const x = lerp(central[i][0], p2p[i][0], m) + Math.sin(clock * 0.0007 + phases[i]) * bob;
      const y = lerp(central[i][1], p2p[i][1], m) + Math.cos(clock * 0.0006 + phases[i]) * bob;
      return [w / 2 + x * s, h / 2 + y * s];
    };

    const spawn = (m: number) => {
      const live = E.map((e, i) => ({ i, wgt: lerp(e.c, e.p, m) })).filter((x) => x.wgt > 0.6);
      if (!live.length) return;
      const pick = live[Math.floor(Math.random() * live.length)];
      packets.push({
        e: pick.i,
        t: 0,
        dir: Math.random() > 0.5 ? 1 : -1,
        speed: 0.00045 + Math.random() * 0.0004,
        hue: Math.random() > 0.35 ? "ember" : "signal",
      });
    };

    const draw = (dt: number) => {
      // Ease the topology blend toward its target.
      const k = reduce ? 1 : Math.min(1, dt * 0.0022);
      mix.current += (target.current - mix.current) * k;
      const m = ease(Math.max(0, Math.min(1, mix.current)));

      ctx.clearRect(0, 0, w, h);
      const s = Math.min(w, h) * 0.44;

      // Faint orbit rings for depth.
      ctx.lineWidth = 1;
      for (const r of [0.36, 0.74, 1.04]) {
        ctx.beginPath();
        ctx.setLineDash([2, 6]);
        ctx.strokeStyle = `rgba(${pal.paper},${(pal.light ? 0.09 : 0.05) - r * 0.02})`;
        ctx.arc(w / 2, h / 2, s * r, 0, TAU);
        ctx.stroke();
      }
      ctx.setLineDash([]);

      // Edges.
      E.forEach((e) => {
        const a = lerp(e.c, e.p, m);
        if (a < 0.02) return;
        const [x1, y1] = pos(e.a, m);
        const [x2, y2] = pos(e.b, m);
        ctx.strokeStyle = `rgba(${pal.paper},${(pal.light ? 0.2 : 0.16) * a})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      });

      // Message packets travelling along edges.
      if (!reduce) {
        if (Math.random() < dt * 0.006 && packets.length < 18) spawn(m);
        packets = packets.filter((p) => p.t < 1);
        for (const p of packets) {
          p.t += p.speed * dt;
          const e = E[p.e];
          const a = lerp(e.c, e.p, m);
          const [x1, y1] = pos(p.dir === 1 ? e.a : e.b, m);
          const [x2, y2] = pos(p.dir === 1 ? e.b : e.a, m);
          const tt = ease(Math.min(1, p.t));
          const x = lerp(x1, x2, tt);
          const y = lerp(y1, y2, tt);
          const col = p.hue === "ember" ? pal.ember : pal.signal;
          const g = ctx.createRadialGradient(x, y, 0, x, y, 9);
          g.addColorStop(0, `rgba(${col},${0.9 * a})`);
          g.addColorStop(1, `rgba(${col},0)`);
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(x, y, 9, 0, TAU);
          ctx.fill();
        }
      }

      // Nodes.
      for (let i = 0; i < N; i++) {
        const [x, y] = pos(i, m);
        const hub = i === 0 ? 1 - m : 0;
        const r = 5 + hub * 7;
        if (hub > 0.05) {
          const g = ctx.createRadialGradient(x, y, 0, x, y, 46);
          g.addColorStop(0, `rgba(${pal.ember},${(pal.light ? 0.22 : 0.28) * hub})`);
          g.addColorStop(1, `rgba(${pal.ember},0)`);
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(x, y, 46, 0, TAU);
          ctx.fill();
        }
        ctx.fillStyle = `rgb(${pal.node})`;
        ctx.strokeStyle = hub > 0.5 ? `rgba(${pal.ember},${0.5 + hub * 0.5})` : `rgba(${pal.paper},${pal.light ? 0.5 : 0.55})`;
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, TAU);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = hub > 0.5 ? `rgb(${pal.ember})` : `rgba(${pal.paper},0.85)`;
        ctx.beginPath();
        ctx.arc(x, y, 1.8 + hub * 1.5, 0, TAU);
        ctx.fill();

        // Labels (skipped on very small canvases to avoid collisions)
        if (Math.min(w, h) < 340) continue;
        ctx.font = `500 10px ${mono}`;
        ctx.textAlign = "center";
        if (i === 0 && hub > 0.05) {
          ctx.fillStyle = `rgba(${pal.emberSoft},${hub * 0.9})`;
          ctx.fillText("ORCHESTRATOR", x, y + r + 16);
        } else {
          ctx.fillStyle = `rgba(${pal.mute},${pal.light ? 0.85 : 0.55})`;
          ctx.fillText(`A${String(i).padStart(2, "0")}`, x, y - r - 9);
        }
      }
    };

    const loop = (now: number) => {
      const dt = Math.min(64, now - last);
      last = now;
      clock += dt;
      draw(dt);
      if (!reduce && visible) raf = requestAnimationFrame(loop);
    };

    resize();
    const ro = new ResizeObserver(() => {
      resize();
      if (reduce) draw(16);
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && document.visibilityState === "visible";
      cancelAnimationFrame(raf);
      if (visible) {
        last = performance.now();
        raf = requestAnimationFrame(loop);
      }
    });
    io.observe(canvas);

    // Re-read colours when the theme changes.
    const themeObserver = new MutationObserver(() => {
      pal = readPalette();
      if (reduce) draw(16);
    });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    // In reduced-motion mode, redraw only when the topology changes.
    let poll = 0;
    if (reduce) {
      draw(16);
      poll = window.setInterval(() => draw(16), 250);
    }

    return () => {
      cancelAnimationFrame(raf);
      window.clearInterval(poll);
      ro.disconnect();
      io.disconnect();
      themeObserver.disconnect();
    };
  }, []);

  const choose = (t: Topology) => {
    setUserChose(true);
    setTopology(t);
  };

  return (
    <figure className="relative flex h-full w-full flex-col">
      <div className="relative min-h-0 flex-1">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full"
          role="img"
          aria-label={`Animated diagram of eight LLM agents coordinating in a ${
            topology === "centralized" ? "centralized, orchestrator-led" : "peer-to-peer"
          } topology, the two architectures compared in my thesis.`}
        />
      </div>
      <figcaption className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
        <span className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-paper-mute">
          <span className="sm:hidden">Fig. 01 — Topologies</span><span className="hidden sm:inline">Fig. 01 — Coordination topologies under study</span>
        </span>
        <div className="flex rounded-full border border-line bg-ink-950/60 p-0.5" role="group" aria-label="Choose topology">
          {(["centralized", "p2p"] as const).map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={topology === t}
              onClick={() => choose(t)}
              className={`rounded-full px-3 py-1.5 font-mono text-[0.68rem] uppercase tracking-wider transition-colors ${
                topology === t ? "bg-tint/[0.09] text-paper" : "text-paper-mute hover:text-paper"
              }`}
            >
              {t === "centralized" ? "Centralized" : "Peer-to-peer"}
            </button>
          ))}
        </div>
      </figcaption>
    </figure>
  );
}
