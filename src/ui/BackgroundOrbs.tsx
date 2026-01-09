import React from "react";

export default function BackgroundOrbs() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10">
      <div className="absolute -left-24 top-28 h-[420px] w-[420px] rounded-full blur-3xl opacity-70 bg-violet-600/35" />
      <div className="absolute -right-24 top-28 h-[360px] w-[360px] rounded-full blur-3xl opacity-70 bg-emerald-500/25" />
      <div className="absolute left-[40%] -bottom-56 h-[420px] w-[420px] rounded-full blur-3xl opacity-70 bg-cyan-400/25" />
    </div>
  );
}
