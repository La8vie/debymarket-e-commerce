import { redirect } from "next/navigation";
import { db } from "@/backend/db";
import { orders, orderItems } from "@/backend/db/schema";
import { desc } from "drizzle-orm";
import { formatXOF } from "@/backend/lib/format";
import { isAuthenticated } from "../lib/auth";

export const dynamic = "force-dynamic";

export default async function OrdersPage() {
  if (!(await isAuthenticated())) redirect("/admin/login");

  const allOrders = await db.select().from(orders).orderBy(desc(orders.createdAt));

  return (
    <div>
      <h1 className="font-display text-3xl font-semibold mb-6">Commandes</h1>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Réf</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Client</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Ville</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Paiement</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Total</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Statut</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {allOrders.map((o) => (
                <tr key={o.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-mono text-xs">{o.reference}</td>
                  <td className="px-6 py-4">
                    <p className="font-medium text-sm">{o.fullName}</p>
                    <p className="text-xs text-gray-500">{o.phone}</p>
                  </td>
                  <td className="px-6 py-4 text-sm">{o.commune}, {o.city}</td>
                  <td className="px-6 py-4 text-sm">
                    <span className="capitalize">{o.paymentMethod.replace("_", " ")}</span>
                  </td>
                  <td className="px-6 py-4 font-semibold">{formatXOF(o.total)}</td>
                  <td className="px-6 py-4">
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      o.paymentStatus === "paid" ? "bg-emerald-100 text-emerald-700" :
                      o.status === "pending" ? "bg-amber-100 text-amber-700" :
                      "bg-gray-100 text-gray-700"
                    }`}>
                      {o.paymentStatus === "paid" ? "Payé" : o.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {allOrders.length === 0 && (
            <div className="p-12 text-center text-gray-500">Aucune commande</div>
          )}
        </div>
      </div>
    </div>
  );
}
