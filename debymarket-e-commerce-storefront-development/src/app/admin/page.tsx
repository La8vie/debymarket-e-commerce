import { redirect } from "next/navigation";
import Link from "next/link";
import { db } from "@/backend/db";
import { orders, products, orderItems } from "@/backend/db/schema";
import { sql, desc, eq, gte, and } from "drizzle-orm";
import { formatXOF } from "@/backend/lib/format";
import { isAuthenticated } from "./lib/auth";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  if (!(await isAuthenticated())) redirect("/admin/login");

  const last7 = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
  const last30 = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);

  const [
    revenueToday,
    revenue7d,
    ordersCount,
    pendingOrders,
    productsCount,
    recentOrders,
    topProducts,
  ] = await Promise.all([
    db
      .select({ sum: sql<number>`COALESCE(sum(total::numeric), 0)::int` })
      .from(orders)
      .where(
        and(
          eq(orders.paymentStatus, "paid"),
          gte(orders.createdAt, new Date(Date.now() - 24 * 60 * 60 * 1000)),
        ),
      ),
    db
      .select({ sum: sql<number>`COALESCE(sum(total::numeric), 0)::int` })
      .from(orders)
      .where(and(eq(orders.paymentStatus, "paid"), gte(orders.createdAt, last7))),
    db.select({ count: sql<number>`count(*)::int` }).from(orders),
    db
      .select({ count: sql<number>`count(*)::int` })
      .from(orders)
      .where(eq(orders.status, "pending")),
    db.select({ count: sql<number>`count(*)::int` }).from(products),
    db.select().from(orders).orderBy(desc(orders.createdAt)).limit(10),
    Promise.resolve([] as { name: string; sold: number; revenue: number }[]),
  ]);

  const stats = [
    { label: "Revenu aujourd'hui", value: formatXOF(revenueToday[0]?.sum ?? 0), color: "from-emerald-500 to-teal-600", icon: "" },
    { label: "Revenu 7j", value: formatXOF(revenue7d[0]?.sum ?? 0), color: "from-blue-500 to-indigo-600", icon: "📈" },
    { label: "Commandes totales", value: String(ordersCount[0]?.count ?? 0), color: "from-amber-500 to-orange-600", icon: "" },
    { label: "En attente", value: String(pendingOrders[0]?.count ?? 0), color: "from-rose-500 to-pink-600", icon: "⏳" },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-3xl font-semibold">Dashboard</h1>
          <p className="text-sm text-gray-600 mt-1">Vue d'ensemble de votre activité</p>
        </div>
        <Link
          href="/api/admin/auth"
          className="text-sm text-gray-600 hover:text-red-600"
        >
          Déconnexion
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((s) => (
          <div key={s.label} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-3">
              <span className="text-2xl">{s.icon}</span>
              <div className={`h-8 w-8 rounded-lg bg-gradient-to-br ${s.color}`} />
            </div>
            <p className="text-sm text-gray-600">{s.label}</p>
            <p className="font-display text-2xl font-semibold mt-1">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="font-display text-lg font-semibold mb-4">Commandes récentes</h2>
          <div className="space-y-3">
            {recentOrders.length === 0 ? (
              <p className="text-sm text-gray-500">Aucune commande pour le moment</p>
            ) : (
              recentOrders.map((o) => (
                <div key={o.id} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                  <div>
                    <p className="font-mono text-xs text-gray-500">{o.reference}</p>
                    <p className="text-sm font-medium">{o.fullName}</p>
                    <p className="text-xs text-gray-600">{o.city}, {o.commune}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">{formatXOF(o.total)}</p>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${
                      o.paymentStatus === "paid" ? "bg-emerald-100 text-emerald-700" :
                      o.status === "pending" ? "bg-amber-100 text-amber-700" :
                      "bg-gray-100 text-gray-700"
                    }`}>
                      {o.paymentStatus === "paid" ? "Payé" : o.status}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="font-display text-lg font-semibold mb-4">Produits populaires</h2>
          <div className="space-y-3">
            {topProducts.length === 0 ? (
              <p className="text-sm text-gray-500">Pas encore de ventes</p>
            ) : (
              topProducts.map((p, i) => (
                <div key={i} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                  <div>
                    <p className="text-sm font-medium">{p.name}</p>
                    <p className="text-xs text-gray-600">{p.sold} vendus</p>
                  </div>
                  <p className="font-semibold">{formatXOF(p.revenue ?? 0)}</p>
                </div>
              ))
            )}
          </div>
          <div className="mt-4 pt-4 border-t border-gray-100">
            <p className="text-sm text-gray-600">Total produits en catalogue</p>
            <p className="font-display text-2xl font-semibold">{productsCount[0]?.count ?? 0}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
