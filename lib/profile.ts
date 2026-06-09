// Profil utilisateur — stocké localStorage (app perso, pas de backend user)

export type Profile = {
  gender: string;
  age: string;
  targetGender: string;
  context: string; // app de rencontre, irl, collègue...
  goal: string; // relation, fun, sexe, voir...
  vibe: string; // ton naturel de l'user
  emojiLevel: string; // jamais / parfois / souvent
  language: string; // fr soutenu / fr djeun / mix
};

export const EMPTY_PROFILE: Profile = {
  gender: "",
  age: "",
  targetGender: "",
  context: "",
  goal: "",
  vibe: "",
  emojiLevel: "",
  language: "",
};

const KEY = "tchatch_profile_v1";

export function loadProfile(): Profile | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    return JSON.parse(raw) as Profile;
  } catch {
    return null;
  }
}

export function saveProfile(p: Profile) {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify(p));
}

export function clearProfile() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(KEY);
}

// Définition des questions d'onboarding
export type Question = {
  key: keyof Profile;
  label: string;
  hint?: string;
  type: "choice" | "text";
  options?: string[];
};

export const QUESTIONS: Question[] = [
  {
    key: "gender",
    label: "Tu es...",
    type: "choice",
    options: ["Un homme", "Une femme", "Autre"],
  },
  {
    key: "age",
    label: "Ta tranche d'âge ?",
    type: "choice",
    options: ["16-20", "21-25", "26-30", "31-40", "40+"],
  },
  {
    key: "targetGender",
    label: "Tu écris à...",
    type: "choice",
    options: ["Un homme", "Une femme", "Peu importe"],
  },
  {
    key: "context",
    label: "Vous vous êtes rencontrés où ?",
    type: "choice",
    options: ["App de rencontre", "Instagram / Snap", "En soirée", "Au taf / études", "Autre"],
  },
  {
    key: "goal",
    label: "Ton objectif avec cette personne ?",
    type: "choice",
    options: ["Relation sérieuse", "Truc fun / léger", "Juste un date", "Je sais pas encore"],
  },
  {
    key: "vibe",
    label: "Ton style naturel, c'est plutôt ?",
    type: "choice",
    options: ["Posé / sincère", "Drôle / second degré", "Direct / cash", "Mystérieux"],
  },
  {
    key: "emojiLevel",
    label: "Tu mets des emojis ?",
    type: "choice",
    options: ["Jamais", "De temps en temps", "Souvent"],
  },
  {
    key: "language",
    label: "Ton niveau de langage ?",
    type: "choice",
    options: ["Soutenu / propre", "Familier / djeun", "Mix des deux"],
  },
];
