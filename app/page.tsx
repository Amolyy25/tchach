"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { loadProfile } from "@/lib/profile";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    const p = loadProfile();
    router.replace(p ? "/coach" : "/onboarding");
  }, [router]);

  return (
    <div className="flex min-h-dvh items-center justify-center">
      <div className="text-center fade-up">
        <div className="text-5xl mb-3">💬</div>
        <h1 className="text-2xl font-bold tracking-tight">Tchatch</h1>
        <p className="text-white/40 text-sm mt-1">Ton wingman IA</p>
      </div>
    </div>
  );
}
