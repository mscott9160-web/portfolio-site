"use client";

import { useState } from "react";

/**
 * BenchmarkPanel
 * Three-way comparison of the fraud investigator approaches over the same
 * 50 IEEE-CIS cases. Every figure below is read from results/comparison.json.
 *
 * Intended for /work/fraud-investigator, under "The decision that mattered".
 */

type Key = "model" | "rules" | "crew";

const DATA: Record<
  Key,
  {
    label: string;
    escalated: number;
    recall: number;
    precision: number;
    fer: number;
    latency: number | null;
    cost: number | null;
    verdict: React.ReactNode;
  }
> = {
  model: {
    label: "Model only",
    escalated: 15,
    recall: 0.52,
    precision: 0.8667,
    fer: 0.08,
    latency: null,
    cost: null,
    verdict: (
      <>
        <strong>Most precise, least useful.</strong> It escalates only when confident, so it misses
        nearly half the fraud. Precision of 0.87 reads well until you notice recall is 0.52.
      </>
    ),
  },
  rules: {
    label: "Rules only",
    escalated: 29,
    recall: 0.72,
    precision: 0.6207,
    fer: 0.44,
    latency: 0.196,
    cost: 0,
    verdict: (
      <>
        <strong>The baseline that makes the agents justify themselves.</strong> Free, effectively
        instant, and it already catches 72% of the fraud. Any agent has to beat this to be worth
        running.
      </>
    ),
  },
  crew: {
    label: "Agent crew",
    escalated: 30,
    recall: 0.76,
    precision: 0.6333,
    fer: 0.44,
    latency: 10.652,
    cost: 0.2341,
    verdict: (
      <>
        <strong>It wins, barely, and it is not free.</strong> Four points of recall over rules-only
        for $0.23 a case and 54&times; the latency. Whether that trade is worth taking depends on
        what a missed case costs, which is exactly the question a cost ledger exists to answer.
      </>
    ),
  },
};

const ROWS: {
  k: "recall" | "precision" | "fer" | "latency" | "cost";
  name: string;
  fmt: (v: number | null) => string;
  scale: (v: number | null) => number;
  warn: boolean;
}[] = [
  {
    k: "recall",
    name: "Escalation recall",
    fmt: (v) => (v as number).toFixed(2),
    scale: (v) => v as number,
    warn: false,
  },
  {
    k: "precision",
    name: "Escalation precision",
    fmt: (v) => (v as number).toFixed(2),
    scale: (v) => v as number,
    warn: false,
  },
  {
    k: "fer",
    name: "False escalation rate",
    fmt: (v) => (v as number).toFixed(2),
    scale: (v) => v as number,
    warn: true,
  },
  {
    k: "latency",
    name: "Latency per case",
    fmt: (v) => (v === null ? "n/a" : `${v.toFixed(2)}s`),
    scale: (v) => (v === null ? 0 : Math.min(v / 11, 1)),
    warn: true,
  },
  {
    k: "cost",
    name: "Cost per case",
    fmt: (v) => (v === null ? "n/a" : `$${v.toFixed(3)}`),
    scale: (v) => (v === null ? 0 : Math.min(v / 0.25, 1)),
    warn: true,
  },
];

export default function BenchmarkPanel() {
  const [key, setKey] = useState<Key>("crew");
  const d = DATA[key];

  return (
    <div className="bm">
      <div className="bm-tabs" role="tablist" aria-label="Approach">
        {(Object.keys(DATA) as Key[]).map((k) => (
          <button
            key={k}
            type="button"
            role="tab"
            className="bm-tab"
            aria-selected={k === key}
            onClick={() => setKey(k)}
          >
            {DATA[k].label}
          </button>
        ))}
      </div>

      <div className="bm-metrics">
        {ROWS.map((r) => {
          const val = d[r.k];
          return (
            <div className="bm-row" key={r.k}>
              <span className="bm-name">{r.name}</span>
              <span className="bm-val">{r.fmt(val)}</span>
              <span className="bm-bar">
                <i
                  className={r.warn ? "bm-warn" : undefined}
                  style={{ width: `${(r.scale(val) * 100).toFixed(1)}%` }}
                />
              </span>
            </div>
          );
        })}
      </div>

      <p className="bm-verdict">{d.verdict}</p>
      <p className="bm-note">
        {d.escalated} of 50 cases escalated. Same cases, same labels, three approaches.
      </p>
    </div>
  );
}
