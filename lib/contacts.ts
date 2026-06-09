// Répertoire de contacts — une personne = un profil de conversation.
// Stocké localStorage (app perso).

export type Tone = {
  audace: number; // 0-100 : soft → très direct/flirt
  humour: number; // 0-100 : sérieux → très drôle
  longueur: number; // 0-100 : court & punchy → développé
};

export type Contact = {
  id: string;
  name: string;
  about: string; // qui c'est, contexte, ce que tu sais (centres d'intérêt, vibe, historique)
  customInstructions: string; // instruction libre "fais des références ciné", "sois cash"
  tone: Tone;
  createdAt: number;
};

export const DEFAULT_TONE: Tone = { audace: 50, humour: 50, longueur: 40 };

const KEY = "tchatch_contacts_v1";
const ACTIVE_KEY = "tchatch_active_contact_v1";

export function loadContacts(): Contact[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    return JSON.parse(raw) as Contact[];
  } catch {
    return [];
  }
}

export function saveContacts(list: Contact[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify(list));
}

export function upsertContact(c: Contact): Contact[] {
  const list = loadContacts();
  const idx = list.findIndex((x) => x.id === c.id);
  if (idx === -1) list.push(c);
  else list[idx] = c;
  saveContacts(list);
  return list;
}

export function deleteContact(id: string): Contact[] {
  const list = loadContacts().filter((c) => c.id !== id);
  saveContacts(list);
  if (getActiveContactId() === id) setActiveContactId(null);
  return list;
}

export function getContact(id: string | null): Contact | null {
  if (!id) return null;
  return loadContacts().find((c) => c.id === id) ?? null;
}

export function getActiveContactId(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(ACTIVE_KEY);
}

export function setActiveContactId(id: string | null) {
  if (typeof window === "undefined") return;
  if (id) localStorage.setItem(ACTIVE_KEY, id);
  else localStorage.removeItem(ACTIVE_KEY);
}

// id sans Math.random/Date interdits ? non, côté navigateur OK.
export function newContact(name: string): Contact {
  return {
    id: `c_${Date.now()}_${Math.floor(Math.random() * 1e6)}`,
    name: name.trim() || "Sans nom",
    about: "",
    customInstructions: "",
    tone: { ...DEFAULT_TONE },
    createdAt: Date.now(),
  };
}
