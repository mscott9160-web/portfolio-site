"use client";

import { useEffect, useRef, useState } from "react";

/**
 * HeroPipeline
 * Animated schematic of the fraud investigator loop:
 *   case -> investigator agent -> (XGBoost tool call) -> reviewer agent -> decision
 *
 * Rates and cost per case are the measured values from results/comparison.json
 * (50-case run). The individual cases drawn are illustrative, not a live run.
 *
 * Styling: canvas colors are read from the site's tokens in globals.css.
 */

const COST_PER_CASE = 0.2341; // measured, agent crew
const ESCALATE_RATE = 0.6; // 30 of 50 cases escalated
const RUN_SIZE = 50; // the measured run the figures above come from
const REST_AFTER_RUN = 2.5; // seconds held on the completed run before restarting

type Particle = {
  t: number;
  seg: number;
  escalate: boolean;
  detour: boolean;
  done: boolean;
};

export default function HeroPipeline() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [running, setRunning] = useState(
    // Safe to read window here: this component only renders on the client (see HeroPipelineLazy).
    () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const runningRef = useRef(running);
  const [stats, setStats] = useState({ cases: 0, esc: 0, clr: 0, cost: 0 });

  useEffect(() => {
    runningRef.current = running;
  }, [running]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let W = 0;
    let H = 0;
    const TOOL_DY = 58;

    const token = (name: string, fallback: string) => {
      const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
      return v || fallback;
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = canvas.clientWidth;
      H = canvas.clientHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const nodes = () => {
      const y = H * 0.42;
      const pad = Math.max(28, W * 0.045);
      const usable = W - pad * 2;
      return [
        { x: pad, y, label: "CASE" },
        { x: pad + usable * 0.32, y, label: "INVESTIGATOR" },
        { x: pad + usable * 0.66, y, label: "REVIEWER" },
        { x: pad + usable, y, label: "DECISION" },
      ];
    };

    let parts: Particle[] = [];
    let cases = 0;
    let esc = 0;
    let clr = 0;
    let cost = 0;
    let spawn = 0;
    let rest = 0;
    let toolPulse = 0;
    let last = 0;
    let raf = 0;
    let sinceFlush = 0;

    const spawnCase = () =>
      parts.push({
        t: 0,
        seg: 0,
        escalate: Math.random() < ESCALATE_RATE,
        detour: false,
        done: false,
      });

    const step = (dt: number) => {
      if (cases >= RUN_SIZE) {
        // The run is complete. Hold the measured totals, then start a fresh run.
        if (parts.length === 0) {
          rest += dt;
          if (rest > REST_AFTER_RUN) {
            rest = 0;
            cases = 0;
            esc = 0;
            clr = 0;
            cost = 0;
            setStats({ cases, esc, clr, cost });
          }
        }
      } else {
        spawn += dt;
        if (spawn > 1.15 && cases + parts.length < RUN_SIZE) {
          spawn = 0;
          spawnCase();
        }
      }
      parts.forEach((p) => {
        p.t += dt * (p.detour ? 1.5 : 0.85);
        if (p.t >= 1) {
          p.t = 0;
          if (p.seg === 0) {
            p.seg = 1;
            p.detour = true;
            toolPulse = 1;
          } else if (p.detour) {
            p.detour = false;
            p.seg = 1;
          } else if (p.seg === 1) {
            p.seg = 2;
          } else if (p.seg === 2) {
            p.done = true;
            cases += 1;
            cost += COST_PER_CASE;
            if (p.escalate) esc += 1;
            else clr += 1;
          }
        }
      });
      parts = parts.filter((p) => !p.done).slice(-14);
      toolPulse = Math.max(0, toolPulse - dt * 1.6);

      sinceFlush += dt;
      if (sinceFlush > 0.2) {
        sinceFlush = 0;
        setStats({ cases, esc, clr, cost });
      }
    };

    const posOf = (p: Particle, N: ReturnType<typeof nodes>) => {
      if (p.detour) {
        const a = N[1];
        const bx = (N[1].x + N[2].x) / 2;
        const by = N[1].y + TOOL_DY;
        const t = p.t < 0.5 ? p.t * 2 : (1 - p.t) * 2;
        return { x: a.x + (bx - a.x) * t, y: a.y + (by - a.y) * t };
      }
      const a = N[p.seg];
      const b = N[Math.min(p.seg + 1, 3)];
      return { x: a.x + (b.x - a.x) * p.t, y: a.y + (b.y - a.y) * p.t };
    };

    const draw = () => {
      const N = nodes();
      const soft = token("--muted", "#687386");
      const rule = token("--line", "#d9dedf");
      const acc = token("--blue", "#1749d1");
      const escC = token("--ink", "#122034");
      const clrC = token("--clear", "#25a56d");
      const panel = token("--background", "#f4f5f1");
      const mono = `500 ${W < 280 ? 8 : 10}px ${token("--font-geist-mono", "ui-monospace, monospace")}`;

      ctx.clearRect(0, 0, W, H);
      ctx.strokeStyle = rule;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(N[0].x, N[0].y);
      ctx.lineTo(N[3].x, N[3].y);
      ctx.stroke();

      const tx = (N[1].x + N[2].x) / 2;
      const ty = N[1].y + TOOL_DY;
      ctx.beginPath();
      ctx.moveTo(N[1].x, N[1].y);
      ctx.lineTo(tx, ty);
      ctx.stroke();

      const r = 12 + toolPulse * 5;
      ctx.beginPath();
      ctx.arc(tx, ty, r, 0, Math.PI * 2);
      ctx.fillStyle = panel;
      ctx.fill();
      ctx.strokeStyle = toolPulse > 0.05 ? acc : rule;
      ctx.lineWidth = toolPulse > 0.05 ? 2.4 : 1.5;
      ctx.stroke();

      ctx.fillStyle = soft;
      ctx.font = mono;
      ctx.textAlign = "center";
      ctx.fillText("XGBOOST", tx, ty + 30);
      ctx.fillText("tool", tx, ty + 43);

      N.forEach((n, i) => {
        const mid = i === 1 || i === 2;
        ctx.beginPath();
        ctx.arc(n.x, n.y, mid ? 11 : 7, 0, Math.PI * 2);
        ctx.fillStyle = panel;
        ctx.fill();
        ctx.strokeStyle = mid ? acc : rule;
        ctx.lineWidth = mid ? 2 : 1.5;
        ctx.stroke();
        ctx.fillStyle = soft;
        ctx.font = mono;
        ctx.textAlign = i === 0 ? "left" : i === 3 ? "right" : "center";
        ctx.fillText(n.label, n.x + (i === 0 ? -6 : i === 3 ? 8 : 0), n.y - 24);
      });

      parts.forEach((p) => {
        const q = posOf(p, N);
        ctx.beginPath();
        ctx.arc(q.x, q.y, 4, 0, Math.PI * 2);
        ctx.fillStyle = p.seg >= 2 ? (p.escalate ? escC : clrC) : acc;
        ctx.globalAlpha = 0.9;
        ctx.fill();
        ctx.globalAlpha = 1;
      });
    };

    const loop = (ts: number) => {
      const dt = Math.min((ts - last) / 1000, 0.05);
      last = ts;
      if (runningRef.current) step(dt);
      draw();
      raf = requestAnimationFrame(loop);
    };

    // Reduced motion: hold one still frame with particles spread along the pipeline.
    if (reduce) {
      parts = [
        { t: 0.5, seg: 0, escalate: true, detour: false, done: false },
        { t: 0.3, seg: 1, escalate: false, detour: false, done: false },
        { t: 0.4, seg: 2, escalate: true, detour: false, done: false },
        { t: 0.8, seg: 2, escalate: false, detour: false, done: false },
      ];
    }
    raf = requestAnimationFrame((t) => {
      last = t;
      loop(t);
    });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div className="hp-stage">
      <canvas
        ref={canvasRef}
        className="hp-canvas"
        aria-label="Animated diagram of a fraud case moving through the investigator agent, the XGBoost scoring tool, and the reviewer agent"
      />
      <div className="hp-foot">
        <Readout k="Cases worked" v={String(stats.cases)} />
        <Readout k="Escalated" v={String(stats.esc)} tone="esc" />
        <Readout k="Cleared" v={String(stats.clr)} tone="clr" />
        <Readout k="Cost tallied" v={`$${stats.cost.toFixed(2)}`} />
        <button
          type="button"
          className="hp-btn"
          aria-pressed={!running}
          onClick={() => setRunning((r) => !r)}
        >
          {running ? "Pause" : "Play"}
        </button>
      </div>
    </div>
  );
}

function Readout({ k, v, tone }: { k: string; v: string; tone?: "esc" | "clr" }) {
  return (
    <div className="hp-readout">
      <span className="hp-k">{k}</span>
      <span className={`hp-v${tone ? ` hp-${tone}` : ""}`}>{v}</span>
    </div>
  );
}
