"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import ImageUpload from "@/components/ImageUpload";
import ResponseCard from "@/components/ResponseCard";
import ContactSheet from "@/components/ContactSheet";
import { loadProfile, type Profile } from "@/lib/profile";
import {
  type Contact,
  loadContacts,
  getActiveContactId,
  setActiveContactId,
  newContact,
} from "@/lib/contacts";

type Result = {
  analysis: string;
  lastMessage: string;
  responses: { naturel: string; taquin: string; charo: string };
};

export default function Coach() {
  const router = useRouter();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [editing, setEditing] = useState<Contact | null>(null);

  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const p = loadProfile();
    if (!p) {
      router.replace("/onboarding");
      return;
    }
    setProfile(p);
    setContacts(loadContacts());
    setActiveId(getActiveContactId());
  }, [router]);

  const activeContact = contacts.find((c) => c.id === activeId) ?? null;

  function selectContact(id: string | null) {
    setActiveId(id);
    setActiveContactId(id);
    setResult(null);
  }

  function createContact() {
    const c = newContact("");
    setEditing(c);
  }

  async function analyze() {
    if (!image || loading) return;
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image, profile, contact: activeContact }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error ?? "Erreur");
      setResult(data);
    } catch (e: any) {
      setError(e?.message ?? "Une erreur est survenue");
    } finally {
      setLoading(false);
    }
  }

  function reset() {
    setImage(null);
    setResult(null);
    setError(null);
  }

  if (!profile) return null;

  return (
    <div className="min-h-dvh px-5 pt-6 pb-24">
      <header className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-xl font-bold tracking-tight">💬 Tchatch</h1>
          <p className="text-xs text-white/40">Envoie un screen, je te coache</p>
        </div>
        <button
          onClick={() => router.push("/onboarding")}
          className="text-xs text-white/40 border border-white/10 rounded-full px-3 py-1.5"
        >
          Profil
        </button>
      </header>

      {/* Barre contacts */}
      <div className="mb-5 -mx-5 px-5 overflow-x-auto">
        <div className="flex gap-2 w-max">
          <button
            onClick={() => selectContact(null)}
            className={`shrink-0 rounded-full px-4 py-2 text-sm border transition ${
              !activeId
                ? "bg-white/10 border-white/30 text-white"
                : "border-white/10 text-white/50"
            }`}
          >
            Sans contact
          </button>
          {contacts.map((c) => (
            <button
              key={c.id}
              onClick={() => selectContact(c.id)}
              onDoubleClick={() => setEditing(c)}
              className={`shrink-0 rounded-full px-4 py-2 text-sm border transition ${
                activeId === c.id
                  ? "bg-accent/20 border-accent text-white"
                  : "border-white/10 text-white/60"
              }`}
            >
              {c.name}
            </button>
          ))}
          <button
            onClick={createContact}
            className="shrink-0 rounded-full px-4 py-2 text-sm border border-dashed border-white/20 text-accent"
          >
            + Nouveau
          </button>
        </div>
      </div>

      {activeContact && (
        <button
          onClick={() => setEditing(activeContact)}
          className="mb-4 w-full text-left rounded-xl bg-white/5 px-3 py-2 text-xs text-white/50"
        >
          Réponses calées pour <b className="text-white/80">{activeContact.name}</b> ·
          touche pour modifier le ton
        </button>
      )}

      <ImageUpload onImage={setImage} preview={image} />

      {image && !result && (
        <button
          onClick={analyze}
          disabled={loading}
          className="mt-4 w-full rounded-2xl bg-accent py-4 font-semibold text-white transition active:scale-[0.98] disabled:opacity-50"
        >
          {loading ? "Analyse en cours..." : "✨ Quoi répondre ?"}
        </button>
      )}

      {error && (
        <div className="mt-4 rounded-xl bg-red-500/10 border border-red-500/30 p-3 text-sm text-red-300">
          {error}
        </div>
      )}

      {result && (
        <div className="mt-6">
          {result.analysis && (
            <div className="mb-4 rounded-xl bg-white/5 p-3 fade-up">
              <p className="text-xs text-white/40 mb-0.5">Analyse</p>
              <p className="text-sm text-white/80">{result.analysis}</p>
            </div>
          )}

          <div className="flex flex-col gap-3">
            <ResponseCard type="naturel" text={result.responses.naturel} />
            <ResponseCard type="taquin" text={result.responses.taquin} />
            <ResponseCard type="charo" text={result.responses.charo} />
          </div>

          <button
            onClick={reset}
            className="mt-6 w-full rounded-2xl border border-white/10 py-3.5 font-medium text-white/70 transition active:scale-[0.98]"
          >
            Nouvelle conversation
          </button>
        </div>
      )}

      {editing && (
        <ContactSheet
          contact={editing}
          onClose={() => setEditing(null)}
          onSaved={(c) => {
            setContacts(loadContacts());
            selectContact(c.id);
            setEditing(null);
          }}
          onDeleted={() => {
            setContacts(loadContacts());
            setActiveId(getActiveContactId());
            setEditing(null);
          }}
        />
      )}
    </div>
  );
}
