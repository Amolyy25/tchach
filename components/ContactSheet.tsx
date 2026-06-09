"use client";

import { useState } from "react";
import { type Contact, type Tone, deleteContact, upsertContact } from "@/lib/contacts";

type Props = {
  contact: Contact;
  onClose: () => void;
  onSaved: (c: Contact) => void;
  onDeleted: (id: string) => void;
};

const SLIDERS: { key: keyof Tone; label: string; low: string; high: string }[] = [
  { key: "audace", label: "Audace", low: "Soft", high: "Cash / flirt" },
  { key: "humour", label: "Humour", low: "Sérieux", high: "Très drôle" },
  { key: "longueur", label: "Longueur", low: "Court", high: "Développé" },
];

export default function ContactSheet({ contact, onClose, onSaved, onDeleted }: Props) {
  const [draft, setDraft] = useState<Contact>(contact);

  function set<K extends keyof Contact>(key: K, value: Contact[K]) {
    setDraft((d) => ({ ...d, [key]: value }));
  }
  function setTone(key: keyof Tone, value: number) {
    setDraft((d) => ({ ...d, tone: { ...d.tone, [key]: value } }));
  }

  function save() {
    const clean = { ...draft, name: draft.name.trim() || "Sans nom" };
    upsertContact(clean);
    onSaved(clean);
  }

  function remove() {
    if (!confirm(`Supprimer ${draft.name} ?`)) return;
    deleteContact(draft.id);
    onDeleted(draft.id);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60">
      <div className="app-shell w-full max-h-[92dvh] overflow-y-auto rounded-t-3xl bg-card p-5 fade-up">
        <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-white/20" />

        <label className="block text-xs text-white/40 mb-1">Prénom / surnom</label>
        <input
          value={draft.name}
          onChange={(e) => set("name", e.target.value)}
          placeholder="Ex : Louanne"
          className="w-full rounded-xl bg-bg border border-white/10 px-3 py-3 mb-4 outline-none focus:border-accent"
        />

        <label className="block text-xs text-white/40 mb-1">
          Ce que tu sais sur elle/lui
        </label>
        <textarea
          value={draft.about}
          onChange={(e) => set("about", e.target.value)}
          rows={3}
          placeholder="Étudiante en info à Lyon, aime la rando et les chats, on s'est matchés sur Tinder, elle a de l'humour..."
          className="w-full rounded-xl bg-bg border border-white/10 px-3 py-3 mb-5 outline-none focus:border-accent resize-none"
        />

        <p className="text-xs text-white/40 mb-3">Règle le ton</p>
        <div className="flex flex-col gap-5 mb-5">
          {SLIDERS.map((s) => (
            <div key={s.key}>
              <div className="flex justify-between text-xs text-white/50 mb-1.5">
                <span>{s.low}</span>
                <span className="text-white/70 font-medium">{s.label}</span>
                <span>{s.high}</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={draft.tone[s.key]}
                onChange={(e) => setTone(s.key, Number(e.target.value))}
                className="w-full accent-accent"
              />
            </div>
          ))}
        </div>

        <label className="block text-xs text-white/40 mb-1">
          Consignes perso (optionnel)
        </label>
        <textarea
          value={draft.customInstructions}
          onChange={(e) => set("customInstructions", e.target.value)}
          rows={2}
          placeholder="Ex : fais des références ciné, tutoie toujours, glisse des vannes sur sa team de foot..."
          className="w-full rounded-xl bg-bg border border-white/10 px-3 py-3 mb-5 outline-none focus:border-accent resize-none"
        />

        <div className="flex gap-3">
          <button
            onClick={save}
            className="flex-1 rounded-2xl bg-accent py-3.5 font-semibold text-white active:scale-[0.98]"
          >
            Enregistrer
          </button>
          <button
            onClick={onClose}
            className="rounded-2xl border border-white/10 px-5 py-3.5 text-white/70 active:scale-[0.98]"
          >
            Annuler
          </button>
        </div>

        <button
          onClick={remove}
          className="mt-3 w-full text-center text-sm text-red-400/80 py-2"
        >
          Supprimer ce contact
        </button>
      </div>
    </div>
  );
}
