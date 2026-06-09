# Tchatch — Coach IA

App web mobile-only : envoie un screenshot de conversation, reçois 3 réponses
(Naturel / Taquin / Charo) générées par Grok (xAI). Profil + répertoire de
contacts avec ton personnalisable.

## Stack
- Next.js 14 (App Router) + TypeScript + Tailwind
- API route serveur → Grok `grok-4.3` (vision). Clé jamais exposée au client.

## Dev local
```bash
npm install
cp .env.local.example .env.local   # puis colle ta clé
npm run dev
```
Ouvre http://localhost:3000 (mode mobile dans les DevTools).

## Variable d'environnement (obligatoire)
| Clé | Description |
|-----|-------------|
| `XAI_API_KEY` | Clé API xAI, générée sur https://x.ai/api |

## Déploiement Railway
1. Push le repo sur GitHub.
2. Railway → **New Project → Deploy from GitHub repo**.
3. Onglet **Variables** → ajoute `XAI_API_KEY` = ta clé.
4. Railway lit `railway.json` (build `npm ci && npm run build`, start `npm run start`).
   Le port est injecté via `$PORT` automatiquement.
5. Onglet **Settings → Networking → Generate Domain** pour l'URL publique.

Node est épinglé via `.nvmrc` (20) et `engines` dans `package.json`.
