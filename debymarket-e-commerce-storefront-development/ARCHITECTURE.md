# Architecture Debymarket

## Structure du projet

```
src/
├── frontend/              ← Interface utilisateur (ce que voit le client)
│   ├── components/
│   │   ├── analytics/     # Tracking, events
│   │   ├── cart/          # Panier (drawer, provider)
│   │   ├── layout/        # Header, Footer, AnnouncementBar
│   │   ├── payment/       # Logos moyens de paiement
│   │   ├── product/       # ProductCard, Gallery, Filters, AddToCart
│   │   └── ui/            # Logo, Stars
│   └── providers/         # Context providers
│
├── backend/               ← Logique métier & données
│   ├── db/
│   │   ├── index.ts       # Client PostgreSQL + Drizzle
│   │   └── schema.ts      # Schéma de la base de données
│   ├── lib/
│   │   ├── categories.ts  # Catégories produits
│   │   ├── format.ts      # Utilitaires (formatXOF, slugify)
│   │   ├── products.ts    # Fonctions de requête DB
│   │   └── seed-data.ts   # Données de démonstration
│   └── services/          # Services métier (à venir)
│
└── app/                   ← Routes Next.js (obligatoire à la racine)
    ├── admin/             # Dashboard administrateur
    ├── api/               # Endpoints API
    ├── checkout/          # Tunnel de commande
    ├── products/          # Pages produits
    ├── layout.tsx         # Layout racine
    └── page.tsx           # Page d'accueil
```

## Règles d'organisation

### Frontend (`src/frontend/`)
- **Composants React** uniquement (UI, hooks, providers)
- Pas d'accès direct à la base de données
- Importe depuis `@/backend/` pour les données
- Exemple : `ProductCard` affiche un produit, ne le fetch pas

### Backend (`src/backend/`)
- **Base de données** : schéma, client, requêtes
- **Logique métier** : calculs, validations, services
- **Utilitaires** : formatage, constantes
- Pas de composants React
- Exemple : `fetchProducts()` retourne des données, ne les affiche pas

### App (`src/app/`)
- **Routes Next.js** uniquement (pages, API routes)
- Importe depuis `frontend/` et `backend/`
- Fait le lien entre UI et données
- Exemple : `page.tsx` fetch les produits (backend) et les affiche (frontend)

## Conventions d'import

```typescript
// Frontend → Backend (autorisé)
import { db } from "@/backend/db";
import { fetchProducts } from "@/backend/lib/products";

// Backend → Frontend (interdit ❌)
// Les services backend ne doivent pas importer de composants

// App → Frontend + Backend (autorisé)
import ProductCard from "@/frontend/components/product/ProductCard";
import { fetchProducts } from "@/backend/lib/products";
```

## Exemple de flux

```
1. Client visite /products
2. app/products/page.tsx (Server Component)
   → Importe fetchProducts() depuis @/backend/lib/products
   → Importe ProductCard depuis @/frontend/components/product/ProductCard
   → Fetch les produits depuis la DB
   → Rend les cartes produits
3. Client clique "Ajouter au panier"
   → CartProvider (frontend) met à jour le state
   → localStorage persiste le panier
4. Client passe commande
   → POST /api/checkout
   → API route valide les prix (backend)
   → Insère la commande en DB (backend)
   → Retourne la référence
5. Client paie via Wave/Orange Money
   → Redirection vers l'API de paiement
   → Webhook confirme le paiement
   → Commande marquée comme "paid"
```

## Variables d'environnement

```env
# Base de données
DATABASE_URL=postgresql://...

# Paiements
WAVE_API_SECRET=...
WAVE_MERCHANT_ID=...
ORANGE_MONEY_CLIENT_ID=...
ORANGE_MONEY_CLIENT_SECRET=...
ORANGE_MONEY_MERCHANT_KEY=...

# Admin
ADMIN_PASSWORD=admin123

# App
NEXT_PUBLIC_APP_URL=https://...
```

## Commandes

```bash
# Développement
npm run dev

# Build production
npm run build

# Push schema DB
npx drizzle-kit push

# Seeder les données
curl -X POST http://localhost:3000/api/seed
```
