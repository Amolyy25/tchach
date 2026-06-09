"use client";

import { useState } from "react";

type Props = {
  type: "naturel" | "taquin" | "charo";
  text: string;
};

const META = {
  naturel: { label: "Naturel", emoji: "😊", color: "#3b82f6", desc: "Sincère & posé" },
  taquin: { label: "Taquin", emoji: "😏", color: "#f59e0b", desc: "Joueur & léger" },
  charo: { label: "Charo", emoji: "🔥", color: "#ec4899", desc: "Charmeur assumé" },
};

export default function ResponseCard({ type, text }: Props) {
  const [copied, setCopied] = useState(false);
  const meta = META[type];

  async function copy() {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard refusé : silencieux */
    }
  }

  return (
    <button
      onClick={copy}
      className="fade-up w-full text-left rounded-2xl p-4 bg-card border transition active:scale-[0.98]"
      style={{ borderColor: `${meta.color}40` }}
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-lg">{meta.emoji}</span>
          <span className="font-semibold" style={{ color: meta.color }}>
            {meta.label}
          </span>
          <span className="text-xs text-white/30">{meta.desc}</span>
        </div>
        <span className="text-xs text-white/40">
          {copied ? "✓ Copié" : "Tap pour copier"}
        </span>
      </div>
      <p className="text-[15px] leading-snug text-white/90 whitespace-pre-wrap">
        {text || "—"}
      </p>
    </button>
  );
}
