import { redirect } from "next/navigation";
import { db } from "@/backend/db";
import { events } from "@/backend/db/schema";
import { desc, sql } from "drizzle-orm";
import { isAuthenticated } from "../lib/auth";

export const dynamic = "force-dynamic";

export default async function AnalyticsPage() {
  if (!(await isAuthenticated())) redirect("/admin/login");

  const recentEvents = await db.select().from(events).orderBy(desc(events.createdAt)).limit(50);

  const typeCount = await db
    .select({
      type: events.type,
      count: sql<number>`count(*)::int`,
    })
    .from(events)
    .groupBy(events.type);
  const counts: { type: string; count: number }[] = typeCount as { type: string; count: number }[];

  return (
    <div>
      <h1 className="font-display text-3xl font-semibold mb-6">Analytics</h1>
      <div className="grid md:grid-cols-3 gap-6 mb-6">
        {counts.map((t) => (
          <div key={t.type} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <p className="text-sm text-gray-600 capitalize">{t.type.replace("_", " ")}</p>
            <p className="font-display text-3xl font-semibold mt-2">{t.count}</p>
          </div>
        ))}
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="font-display text-lg font-semibold mb-4">Événements récents</h2>
        <div className="space-y-2 max-h-96 overflow-y-auto">
          {recentEvents.map((e) => (
            <div key={e.id} className="flex items-center justify-between py-2 border-b border-gray-50 text-sm">
              <div>
                <span className="font-medium">{e.type}</span>
                <span className="text-gray-600 ml-2">{e.name}</span>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-500">{e.path}</p>
                <p className="text-xs text-gray-400">
                  {new Date(e.createdAt).toLocaleString("fr-FR")}
                </p>
              </div>
            </div>
          ))}
          {recentEvents.length === 0 && (
            <p className="text-gray-500 text-center py-8">Aucun événement tracké</p>
          )}
        </div>
      </div>
    </div>
  );
}
