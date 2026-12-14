"use client";

import dynamic from "next/dynamic";

const HeroPipeline = dynamic(() => import("./HeroPipeline"), {
  ssr: false,
  loading: () => <div className="hp-stage hp-skeleton" aria-hidden="true" />,
});

export default function HeroPipelineLazy() {
  return <HeroPipeline />;
}
