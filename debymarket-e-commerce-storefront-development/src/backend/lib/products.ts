import { db } from "@/backend/db";
import { products, reviews, type Product, type Review } from "@/backend/db/schema";
import { and, asc, desc, eq, ilike, inArray, or, sql } from "drizzle-orm";

export type SortKey =
  | "featured"
  | "price-asc"
  | "price-desc"
  | "newest"
  | "rating";

export type ProductFilters = {
  category?: string;
  categories?: string[];
  q?: string;
  minPrice?: number;
  maxPrice?: number;
  onSale?: boolean;
  sort?: SortKey;
};

export async function fetchProducts(filters: ProductFilters = {}): Promise<Product[]> {
  const conds = [] as ReturnType<typeof eq>[];

  if (filters.category) conds.push(eq(products.category, filters.category));
  if (filters.categories && filters.categories.length) {
    conds.push(inArray(products.category, filters.categories));
  }
  if (filters.q) {
    const like = `%${filters.q}%`;
    conds.push(
      or(
        ilike(products.name, like),
        ilike(products.brand, like),
        ilike(products.description, like),
      ) as ReturnType<typeof eq>,
    );
  }
  if (typeof filters.minPrice === "number") {
    conds.push(sql`${products.price} >= ${filters.minPrice}` as ReturnType<typeof eq>);
  }
  if (typeof filters.maxPrice === "number") {
    conds.push(sql`${products.price} <= ${filters.maxPrice}` as ReturnType<typeof eq>);
  }
  if (filters.onSale) {
    conds.push(sql`${products.compareAtPrice} IS NOT NULL` as ReturnType<typeof eq>);
  }

  let orderBy;
  switch (filters.sort) {
    case "price-asc":
      orderBy = asc(products.price);
      break;
    case "price-desc":
      orderBy = desc(products.price);
      break;
    case "newest":
      orderBy = desc(products.createdAt);
      break;
    case "rating":
      orderBy = desc(products.rating);
      break;
    case "featured":
    default:
      orderBy = desc(products.featured);
  }

  const query = conds.length
    ? db.select().from(products).where(and(...conds)).orderBy(orderBy)
    : db.select().from(products).orderBy(orderBy);

  return await query;
}

export async function fetchProductBySlug(slug: string): Promise<Product | null> {
  const rows = await db.select().from(products).where(eq(products.slug, slug)).limit(1);
  return rows[0] ?? null;
}

export async function fetchReviews(productId: number): Promise<Review[]> {
  return await db
    .select()
    .from(reviews)
    .where(eq(reviews.productId, productId))
    .orderBy(desc(reviews.createdAt));
}

export async function fetchFeatured(limit = 8): Promise<Product[]> {
  return await db
    .select()
    .from(products)
    .where(eq(products.featured, true))
    .orderBy(desc(products.rating))
    .limit(limit);
}

export async function fetchByCategory(category: string, limit = 4): Promise<Product[]> {
  return await db
    .select()
    .from(products)
    .where(eq(products.category, category))
    .orderBy(desc(products.rating))
    .limit(limit);
}

export async function fetchRelated(product: Product, limit = 4): Promise<Product[]> {
  return await db
    .select()
    .from(products)
    .where(and(eq(products.category, product.category), sql`${products.id} <> ${product.id}`))
    .orderBy(desc(products.rating))
    .limit(limit);
}
