<p align="center">
  <img src="./public/favicon.svg" alt="Logo WokaTroc" width="100" />
</p>

<h1 align="center">WokaTroc — API Backend</h1>

<p align="center">
  <strong>Lab Phase · Développement serveur (GMC)</strong><br/>
  API REST Node.js pour la marketplace e-commerce WokaTroc — contexte <strong>Sénégal</strong>
</p>

<p align="center">
  <a href="https://github.com/DarlynND/Lab-Phase-Back-end-Development-Server-side-Development">
    <img src="https://img.shields.io/badge/GitHub-Lab_Backend-181717?logo=github" alt="Repo lab" />
  </a>
  <img src="https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white" alt="Express" />
  <img src="https://img.shields.io/badge/Prisma-6-2D3748?logo=prisma&logoColor=white" alt="Prisma" />
  <img src="https://img.shields.io/badge/PostgreSQL-16-4169E1?logo=postgresql&logoColor=white" alt="PostgreSQL" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Vitest-3-6E9F18?logo=vitest&logoColor=white" alt="Vitest" />
  <img src="https://img.shields.io/badge/Zod-3-3E67B1?logo=zod&logoColor=white" alt="Zod" />
</p>

<p align="center">
  <code>http://localhost:4000/api/v1</code>
</p>

<p align="center">
  <a href="#à-propos">À propos</a> ·
  <a href="#prérequis">Prérequis</a> ·
  <a href="#installation">Installation</a> ·
  <a href="#architecture">Architecture</a> ·
  <a href="#api-rest">API</a> ·
  <a href="#tests">Tests</a> ·
  <a href="#frontend">Frontend</a> ·
  <a href="#dépannage">Dépannage</a>
</p>

---

## À propos

Ce dépôt contient le **backend serveur** du projet **WokaTroc**, plateforme e-commerce de seconde main développée dans le cadre du **projet final GMC** (Lab Phase — Back-end Development / Server-side Development).

| Élément | Détail |
|---------|--------|
| **Rôle** | API REST JSON consommée par le frontend React |
| **Stack** | Express 5 · TypeScript · Prisma · PostgreSQL 16 · Zod · Vitest + Supertest |
| **Domaine métier** | Catalogue, commandes, livraison, administration (démo) |
| **Contexte** | Données et exemples adaptés au **Sénégal** (+221, Dakar, Mobile Money, transporteurs locaux) |

Les **totaux de commande** et le **stock** sont toujours recalculés côté serveur — le client ne fait que transmettre les intentions (panier, contact, transporteur).

**Dépôt lab :** [DarlynND/Lab-Phase-Back-end-Development-Server-side-Development](https://github.com/DarlynND/Lab-Phase-Back-end-Development-Server-side-Development.git)

**Projet full-stack (frontend + backend) :** [MohaPeth/final-projet-gmc](https://github.com/MohaPeth/final-projet-gmc)

---

## Sommaire

1. [Prérequis](#prérequis)
2. [Installation rapide](#installation-rapide)
3. [Scripts npm](#scripts-npm)
4. [Architecture](#architecture)
5. [Modèle de données](#modèle-de-données)
6. [API REST](#api-rest)
7. [Tests](#tests)
8. [Variables d'environnement](#variables-denvironnement)
9. [Connexion au frontend](#connexion-au-frontend)
10. [Dépannage](#dépannage)

---

## Prérequis

| Outil | Version minimale |
|-------|------------------|
| [Node.js](https://nodejs.org/) | 20+ |
| [pnpm](https://pnpm.io/) | 9+ |
| [Docker Desktop](https://www.docker.com/products/docker-desktop/) | Pour PostgreSQL |

---

## Installation rapide

```bash
# 1. Cloner ce dépôt
git clone https://github.com/DarlynND/Lab-Phase-Back-end-Development-Server-side-Development.git
cd Lab-Phase-Back-end-Development-Server-side-Development

# 2. Variables d'environnement
cp .env.example .env

# 3. Base PostgreSQL (port hôte 5433 — évite le conflit avec un Postgres local sur 5432)
docker compose up -d db

# 4. Dépendances et base de données
pnpm install
pnpm db:generate
pnpm db:migrate
pnpm db:seed

# 5. Lancer l'API en développement
pnpm dev
```

**Vérification :**

```bash
curl http://localhost:4000/api/v1/health
```

Réponse attendue :

```json
{ "data": { "status": "ok", "db": "connected" } }
```

| Service | URL |
|---------|-----|
| API REST | http://localhost:4000/api/v1 |
| Adminer (optionnel) | http://localhost:8080 — lancer avec `docker compose up -d` |

---

## Scripts npm

| Commande | Description |
|----------|-------------|
| `pnpm dev` | API avec hot-reload (`tsx watch`) |
| `pnpm build` | Compilation TypeScript → `dist/` |
| `pnpm start` | Production (`node dist/index.js`) |
| `pnpm test` | Tous les tests (20) |
| `pnpm test:unit` | Tests unitaires sans Docker (9) |
| `pnpm test:integration` | Tests HTTP + PostgreSQL (11) |
| `pnpm test:watch` | Mode interactif Vitest |
| `pnpm db:generate` | Génère le client Prisma |
| `pnpm db:migrate` | Applique les migrations |
| `pnpm db:seed` | Données de démonstration |
| `pnpm db:studio` | Interface Prisma Studio |

---

## Architecture

Flux d'une requête :

```text
Requête HTTP
     │
     ▼
┌─────────────┐
│   routes/   │  Préfixe /api/v1/*
└──────┬──────┘
       ▼
┌─────────────┐
│ controllers │  Entrée / sortie JSON
└──────┬──────┘
       ▼
┌─────────────┐
│  services/  │  Règles métier (stock, totaux, statuts)
└──────┬──────┘
       ▼
┌─────────────┐
│   Prisma    │  PostgreSQL
└─────────────┘
```

Structure du projet :

```text
.
├── docker-compose.yml      # PostgreSQL + Adminer
├── prisma/
│   ├── schema.prisma       # Modèles
│   ├── seed.ts             # Données démo (Sénégal)
│   └── migrations/
├── public/
│   └── favicon.svg
├── src/
│   ├── app.ts              # Factory Express (tests inclus)
│   ├── index.ts            # Point d'entrée
│   ├── routes/
│   ├── controllers/
│   ├── services/
│   ├── middleware/
│   └── validators/         # Schémas Zod
├── tests/
│   ├── unit/
│   └── integration/
├── scripts/
│   └── check-db.ts
├── .env.example
└── package.json
```

**Principes :**

- Validation des entrées avec **Zod** avant la couche service.
- Réponses uniformes : `{ "data": ... }` ou `{ "error": { "message", "code" } }`.
- CORS configuré pour le frontend Vite (`http://localhost:5173` par défaut).
- Factory `createApp()` exportée pour les tests d'intégration sans démarrer un serveur réel.

---

## Modèle de données

| Modèle | Description |
|--------|-------------|
| `Product` | Catalogue (prix, stock, variantes JSON) |
| `Carrier` | Modes de livraison (`jne`, `tiki`, `dhl`) |
| `Order` | Commande + contact client (JSON) |
| `OrderItem` | Lignes produit |
| `OrderHistory` | Historique des changements de statut |
| `ContactMessage` | Messages formulaire contact |

**Cycle de vie commande :**

`en_preparation` → `expedie` → `livre` · ou `annule`

**Données seed (Sénégal) :**

| Élément | Valeur |
|---------|--------|
| Client démo | Amadou Diop — Plateau, Dakar (+221) |
| Transporteurs | Colis Rapide SN · Paiement Express Dakar · DHL Sénégal |
| Commandes test | `WK-2A4F9C` (expédiée) · `WK-71B0DE` (livrée) |
| Produits | 7 articles (hygiène, maison, etc.) |

---

## API REST

Base : `http://localhost:4000/api/v1`

### Format des réponses

Succès :

```json
{ "data": { ... } }
```

Erreur :

```json
{ "error": { "message": "...", "code": "ORDER_NOT_FOUND" } }
```

### Endpoints

#### Santé

| Méthode | Route | Description |
|---------|-------|-------------|
| GET | `/health` | Statut API + connexion DB |

#### Produits

| Méthode | Route | Filtres query |
|---------|-------|---------------|
| GET | `/products` | `q`, `brand`, `category`, `condition` |
| GET | `/products/:id` | — |
| GET | `/products/:id/related` | — |
| GET | `/categories` | — |
| GET | `/brands` | — |

#### Livraison

| Méthode | Route |
|---------|-------|
| GET | `/shipping/methods` |

#### Commandes

| Méthode | Route | Notes |
|---------|-------|-------|
| GET | `/orders` | Filtre `?status=` |
| POST | `/orders` | Création (stock vérifié serveur) |
| GET | `/orders/:id` | Détail |
| GET | `/orders/:id/tracking` | Suivi + historique |

#### Administration (mode démo, sans authentification v1)

| Méthode | Route |
|---------|-------|
| GET | `/admin/orders` |
| PATCH | `/admin/orders/:id/status` |

### Exemple — créer une commande (Sénégal, Mobile Money)

```bash
curl -X POST http://localhost:4000/api/v1/orders \
  -H "Content-Type: application/json" \
  -d "{
    \"items\": [{ \"productId\": \"brosse-dent\", \"qty\": 1 }],
    \"contact\": {
      \"name\": \"Fatou Sall\",
      \"countryCode\": \"+221\",
      \"phone\": \"78 456 12 34\",
      \"email\": \"fatou.sall@example.sn\",
      \"address\": \"Mermoz, Villa n° 12 — Dakar\",
      \"country\": \"SN\",
      \"province\": \"dakar\",
      \"zip\": \"11000\"
    },
    \"carrierId\": \"tiki\",
    \"paymentMethod\": \"momo\"
  }"
```

Réponse : `201 Created` — identifiant `data.id` au format `WK-XXXXXX`.

### Exemple — suivi d'une commande seed

```bash
curl http://localhost:4000/api/v1/orders/WK-2A4F9C/tracking
```

---

## Tests

Suite **Vitest** + **Supertest** — **20 tests** au total.

| Dossier | Contenu | PostgreSQL requis |
|---------|---------|-------------------|
| `tests/unit/` | Génération `WK-*`, validateurs Zod (contact SN) | Non |
| `tests/integration/` | Endpoints HTTP réels | Oui |

```bash
# Unitaires uniquement
pnpm test:unit

# Intégration (DB + seed)
docker compose up -d db
pnpm db:seed
pnpm test:integration

# Suite complète
pnpm test
```

**Couverture fonctionnelle :**

- Format des identifiants commande `WK-XXXXXX`
- Validation contact (+221, Mobile Money, panier vide)
- Health check, catalogue, 404, transporteurs sénégalais
- Commandes seed, création POST, mise à jour statut admin

Vérifier la connexion DB :

```bash
npx tsx scripts/check-db.ts
# → DB OK
```

---

## Variables d'environnement

Copier `.env.example` vers `.env` :

| Variable | Description | Valeur par défaut |
|----------|-------------|-------------------|
| `DATABASE_URL` | Chaîne PostgreSQL | `postgresql://wokatroc:wokatroc@localhost:5433/wokatroc` |
| `PORT` | Port de l'API | `4000` |
| `CORS_ORIGIN` | Origine frontend autorisée | `http://localhost:5173` |
| `NODE_ENV` | Environnement | `development` |

---

## Connexion au frontend

Le frontend React vit dans le dépôt [final-projet-gmc](https://github.com/MohaPeth/final-projet-gmc). Pour le coupler à cette API :

```env
# .env à la racine du frontend
VITE_API_URL=http://localhost:4000/api/v1
```

**Deux terminaux :**

```bash
# Terminal 1 — ce dépôt (backend)
pnpm dev

# Terminal 2 — dépôt frontend
cd ../final-projet-gmc   # ou clone séparé
pnpm install && pnpm dev
```

Le frontend utilise **TanStack Query** (`useProducts`, `useOrders`, `useCarriers`) et un client HTTP centralisé dans `src/lib/api/`.

---

## Dépannage

| Problème | Solution |
|----------|----------|
| `Can't reach database server` | `docker compose up -d db` — attendre ~5 s |
| Port **5432** déjà utilisé | Ce projet mappe Postgres sur le port hôte **5433** |
| Volume Postgres incompatible | `docker compose down -v` puis `docker compose up -d db` |
| Tests d'intégration en échec | `pnpm db:seed` puis `pnpm test:integration` |
| Erreur CORS depuis le navigateur | Vérifier `CORS_ORIGIN=http://localhost:5173` dans `.env` |
| `INSUFFICIENT_STOCK` | Relancer `pnpm db:seed` pour réinitialiser le stock |
| `pnpm` introuvable | `npm install -g pnpm` |

---

## Fonctionnalités livrées (lab)

- [x] API REST versionnée `/api/v1`
- [x] Persistance PostgreSQL via Prisma (migrations + seed)
- [x] Validation Zod sur les entrées
- [x] Règles métier serveur (stock, totaux, statuts)
- [x] Docker Compose pour la base
- [x] Tests unitaires et d'intégration (Vitest + Supertest)
- [x] Données contextualisées Sénégal
- [x] Documentation et exemples `curl`

---

## Licence

Projet académique — **GMC**. Usage pédagogique uniquement.

<p align="center">
  <strong>WokaTroc</strong> · Lab Phase Back-end · GMC 2026
</p>
