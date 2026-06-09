"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  QUESTIONS,
  EMPTY_PROFILE,
  saveProfile,
  type Profile,
} from "@/lib/profile";

export default function Onboarding() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [profile, setProfile] = useState<Profile>(EMPTY_PROFILE);

  const q = QUESTIONS[step];
  const isLast = step === QUESTIONS.length - 1;
  const progress = ((step + 1) / QUESTIONS.length) * 100;

  function pick(value: string) {
    const next = { ...profile, [q.key]: value };
    setProfile(next);
    if (isLast) {
      saveProfile(next);
      router.replace("/coach");
    } else {
      setStep((s) => s + 1);
    }
  }

  return (
    <div className="flex min-h-dvh flex-col px-5 pt-6 pb-10">
      {/* Progress */}
      <div className="flex items-center gap-3 mb-8">
        {step > 0 && (
          <button
            onClick={() => setStep((s) => s - 1)}
            className="text-white/50 text-xl leading-none"
          >
            ‹
          </button>
        )}
        <div className="flex-1 h-1.5 rounded-full bg-white/10 overflow-hidden">
          <div
            className="h-full bg-accent transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className="text-xs text-white/40">
          {step + 1}/{QUESTIONS.length}
        </span>
      </div>

      <div className="flex-1 flex flex-col justify-center" key={step}>
        <h2 className="text-2xl font-bold mb-1 fade-up">{q.label}</h2>
        {q.hint && <p className="text-white/40 text-sm mb-6">{q.hint}</p>}

        <div className="mt-6 flex flex-col gap-3">
          {q.options?.map((opt, i) => (
            <button
              key={opt}
              onClick={() => pick(opt)}
              className="fade-up rounded-2xl bg-card border border-white/10 px-4 py-4 text-left font-medium transition active:scale-[0.98] hover:border-accent/60"
              style={{ animationDelay: `${i * 40}ms` }}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>

      <p className="text-center text-xs text-white/25 mt-6">
        Ces infos personnalisent tes réponses. Stockées sur ton téléphone
        uniquement.
      </p>
    </div>
  );
}
