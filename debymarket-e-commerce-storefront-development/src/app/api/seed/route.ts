import { NextResponse } from "next/server";
import { db } from "@/backend/db";
import { products, reviews } from "@/backend/db/schema";
import { SEED_PRODUCTS } from "@/backend/lib/seed-data";
import { sql } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function GET() {
  return runSeed();
}

export async function POST() {
  return runSeed();
}

async function runSeed() {
  try {
    console.log("Starting auto-migration and seeding...");

    // 1. Création automatique des tables (DDL) si elles n'existent pas
    await db.execute(sql`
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
    `);

    await db.execute(sql`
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
    `);

    await db.execute(sql`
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
    `);

    await db.execute(sql`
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
    `);

    await db.execute(sql`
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
    `);

    console.log("Tables created successfully (if not existed).");

    // 2. Vérifier si les produits existent déjà
    const existing = await db.select({ c: sql<number>`count(*)::int` }).from(products);
    const count = existing[0]?.c ?? 0;
    if (count > 0) {
      return NextResponse.json({
        ok: true,
        message: "Les tables existent déjà et contiennent des produits.",
        productsCount: count,
      });
    }

    // 3. Insérer les produits et avis de démonstration
    console.log("Seeding products...");
    for (const p of SEED_PRODUCTS) {
      const { reviews: r, ...prod } = p;
      const [inserted] = await db.insert(products).values(prod as any).returning({ id: products.id });
      if (r.length) {
        await db.insert(reviews).values(
          r.map((rev) => ({ ...rev, productId: inserted.id })),
        );
      }
    }

    const finalCount = await db.select({ c: sql<number>`count(*)::int` }).from(products);
    console.log(`Successfully seeded ${finalCount[0]?.c} products.`);

    return NextResponse.json({
      ok: true,
      message: "Félicitations ! Votre base de données Supabase a été initialisée et seedée avec succès.",
      seeded: true,
      productsCount: finalCount[0]?.c ?? 0,
    });
  } catch (e) {
    console.error("Seed error:", e);
    return NextResponse.json(
      { ok: false, error: (e as Error).message },
      { status: 500 },
    );
  }
}
