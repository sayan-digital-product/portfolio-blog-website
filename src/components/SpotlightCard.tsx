"use client";

import type { PointerEvent, ReactNode } from "react";

// Card with a soft highlight that follows the pointer (see .spot in globals.css).
export default function SpotlightCard({ className = "", children }: { className?: string; children: ReactNode }) {
  function move(e: PointerEvent<HTMLDivElement>) {
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - box.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - box.top}px`);
  }

  return (
    <div onPointerMove={move} className={`spot rounded-[28px] border border-white/10 p-7 ${className}`}>
      {children}
    </div>
  );
}
