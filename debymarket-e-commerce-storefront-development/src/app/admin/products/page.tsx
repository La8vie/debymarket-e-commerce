import { redirect } from "next/navigation";
import { db } from "@/backend/db";
import { products } from "@/backend/db/schema";
import { desc } from "drizzle-orm";
import { formatXOF } from "@/backend/lib/format";
import { isAuthenticated } from "../lib/auth";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function ProductsPage() {
  if (!(await isAuthenticated())) redirect("/admin/login");

  const allProducts = await db.select().from(products).orderBy(desc(products.createdAt));

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-3xl font-semibold">Produits</h1>
        <Link href="/products" className="text-sm text-emerald-600 hover:underline">
          Voir la boutique →
        </Link>
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Nom</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Catégorie</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Prix</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Stock</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Note</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {allProducts.map((p) => (
                <tr key={p.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <Link href={`/products/${p.slug}`} className="font-medium text-sm hover:text-emerald-600">
                      {p.name}
                    </Link>
                    <p className="text-xs text-gray-500">{p.brand}</p>
                  </td>
                  <td className="px-6 py-4 text-sm capitalize">{p.category}</td>
                  <td className="px-6 py-4 font-semibold text-sm">{formatXOF(p.price)}</td>
                  <td className="px-6 py-4 text-sm">
                    <span className={p.stock < 10 ? "text-rose-600 font-medium" : ""}>
                      {p.stock}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm">{p.rating} ★</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
