import React from "react";

export default function Avatar() {
  return (
    <div className="relative">
      <img
        src="https://api.dicebear.com/9.x/bottts-neutral/svg?seed=Hamza"
        alt="Avatar"
        className="h-28 w-28 rounded-2xl border border-neutral-800 bg-neutral-900 p-1 shadow"
      />
      <span className="absolute -right-2 -top-2 inline-flex h-5 items-center justify-center rounded-full bg-emerald-400/20 px-2 text-xs text-emerald-300 border border-emerald-500/40">
        Available
      </span>
    </div>
  );
}
