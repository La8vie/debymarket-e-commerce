# Déploiement sur Vercel

## ✅ Correction appliquée

Le chargement de la base de données est maintenant **lazy** : le build passe même sans `DATABASE_URL`. L'erreur n'apparaîtra qu'au runtime si quelqu'un accède à une page qui utilise la DB.

---

## 1️ Configurer les variables d'environnement sur Vercel

### Via le dashboard Vercel

1. Va sur https://vercel.com/dashboard
2. Sélectionne ton projet **debymarket**
3. Clique sur **Settings** → **Environment Variables**
4. Ajoute ces variables :

| Clé | Valeur | Environnement |
|-----|--------|---------------|
| `DATABASE_URL` | `postgresql://postgres:lLVT5js938IZ63hq@db.saniglmddsxenaxootgh.supabase.co:5432/postgres?sslmode=require` | Production, Preview, Development |
| `ADMIN_PASSWORD` | `admin123` (ou ton mot de passe) | Production, Preview, Development |
| `NEXT_PUBLIC_APP_URL` | `https://ton-projet.vercel.app` | Production |

### Optionnel (paiements réels)

| Clé | Valeur |
|-----|--------|
| `WAVE_API_SECRET` | Ton secret Wave |
| `WAVE_MERCHANT_ID` | Ton merchant ID Wave |
| `WAVE_WEBHOOK_SECRET` | Ton webhook secret Wave |
| `ORANGE_MONEY_CLIENT_ID` | Ton client ID Orange |
| `ORANGE_MONEY_CLIENT_SECRET` | Ton client secret Orange |
| `ORANGE_MONEY_MERCHANT_KEY` | Ta merchant key Orange |

---

## 2️⃣ Préparer la base de données Supabase

Si ce n'est pas déjà fait, crée les tables sur Supabase :

1. Va sur https://app.supabase.com
2. Ouvre ton projet → **SQL Editor**
3. Colle le script SQL ci-dessous et clique **Run**

```sql
-- Tables Debymarket
CREATE TABLE IF NOT EXISTS products (
  id SERIAL PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  brand TEXT NOT NULL,
  category TEXT NOT NULL,
  subcategory TEXT NOT NULL,
  description TEXT NOT NULL,
  highlights JSONB NOT NULL DEFAULT '[]',
  price NUMERIC(12,2) NOT NULL,
  compare_at_price NUMERIC(12,2),
  currency TEXT NOT NULL DEFAULT 'XOF',
  images JSONB NOT NULL DEFAULT '[]',
  colors JSONB NOT NULL DEFAULT '[]',
  sizes JSONB NOT NULL DEFAULT '[]',
  stock INTEGER NOT NULL DEFAULT 0,
  rating NUMERIC(3,2) NOT NULL DEFAULT '0',
  review_count INTEGER NOT NULL DEFAULT 0,
  featured BOOLEAN NOT NULL DEFAULT false,
  is_new BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS reviews (
  id SERIAL PRIMARY KEY,
  product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  author TEXT NOT NULL,
  city TEXT NOT NULL,
  rating INTEGER NOT NULL,
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS orders (
  id SERIAL PRIMARY KEY,
  reference TEXT NOT NULL UNIQUE,
  full_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  city TEXT NOT NULL,
  commune TEXT NOT NULL,
  address TEXT NOT NULL,
  notes TEXT,
  payment_method TEXT NOT NULL,
  payment_status TEXT NOT NULL DEFAULT 'pending',
  payment_id TEXT,
  subtotal NUMERIC(12,2) NOT NULL,
  shipping NUMERIC(12,2) NOT NULL,
  total NUMERIC(12,2) NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',
  paid_at TIMESTAMP,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS order_items (
  id SERIAL PRIMARY KEY,
  order_id INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id INTEGER NOT NULL REFERENCES products(id),
  product_name TEXT NOT NULL,
  product_image TEXT NOT NULL,
  unit_price NUMERIC(12,2) NOT NULL,
  quantity INTEGER NOT NULL,
  variant TEXT
);

CREATE TABLE IF NOT EXISTS events (
  id SERIAL PRIMARY KEY,
  type TEXT NOT NULL,
  name TEXT NOT NULL,
  properties JSONB DEFAULT '{}',
  session_id TEXT,
  user_agent TEXT,
  referrer TEXT,
  path TEXT NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);
```

---

## 3️⃣ Seeder les données après déploiement

Une fois le site déployé, visite :
```
https://ton-projet.vercel.app/api/seed
```

Cela insérera automatiquement les **16 produits + 28 avis** dans Supabase.

---

## 4️ Redéployer

Après avoir ajouté les variables d'environnement :

1. Va sur **Deployments** dans Vercel
2. Clique sur les **⋯** du dernier deploy
3. Choisis **Redeploy**
4. Coche **Use existing Build Cache** (optionnel)
5. Clique **Redeploy**

Ou pousse un nouveau commit :
```bash
git add .
git commit -m "fix: lazy DB loading for Vercel build"
git push
```

---

## 🔍 Vérification

Après déploiement, teste :

| URL | Attendu |
|-----|---------|
| `https://ton-projet.vercel.app` | ✅ Page d'accueil |
| `https://ton-projet.vercel.app/products` | ✅ Liste produits |
| `https://ton-projet.vercel.app/api/health` | ✅ `{"ok":true}` |
| `https://ton-projet.vercel.app/admin` | → Redirige vers `/admin/login` |
| `https://ton-projet.vercel.app/admin/login` | ✅ Page login (mot de passe: admin123) |

---

## 🐛 Dépannage

### "DATABASE_URL is required" au runtime
→ Variable non configurée dans Vercel. Ajoute-la dans Settings → Environment Variables.

### "Relation products does not exist"
→ Tables non créées sur Supabase. Exécute le script SQL ci-dessus.

### "No products found"
→ Données non seedées. Visite `/api/seed` après déploiement.

### Build fail sur Vercel
→ Le build devrait passer maintenant grâce au lazy loading. Si ça fail encore, vérifie les logs.

---

## 📝 Notes

- **Mode simulation** : Si les clés Wave/Orange Money ne sont pas configurées, les paiements sont simulés (succès direct pour démo).
- **SSL requis** : L'URL Supabase doit inclure `?sslmode=require` pour les connexions cloud.
- **Admin password** : Change le mot de passe par défaut en production (`ADMIN_PASSWORD` dans Vercel).
