import { NextRequest, NextResponse } from "next/server";
import { db } from "@/backend/db";
import { events, orders } from "@/backend/db/schema";
import { sql, desc, eq, and, gte } from "drizzle-orm";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const action = searchParams.get("action") ?? "stats";

  if (action === "stats") {
    const last7 = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    const last30 = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);

    const [
      totalEvents,
      pageViews7d,
      purchases7d,
      purchases30d,
      revenue30d,
      topPages,
      recentEvents,
      ordersCount,
      pendingOrders,
    ] = await Promise.all([
      db.select({ count: sql<number>`count(*)::int` }).from(events),
      db
        .select({ count: sql<number>`count(*)::int` })
        .from(events)
        .where(and(eq(events.type, "page_view"), gte(events.createdAt, last7))),
      db
        .select({ count: sql<number>`count(*)::int` })
        .from(events)
        .where(and(eq(events.type, "purchase"), gte(events.createdAt, last7))),
      db
        .select({ count: sql<number>`count(*)::int` })
        .from(events)
        .where(and(eq(events.type, "purchase"), gte(events.createdAt, last30))),
      db
        .select({ sum: sql<number>`COALESCE(sum(total::numeric), 0)::int` })
        .from(orders)
        .where(and(eq(orders.paymentStatus, "paid"), gte(orders.createdAt, last30))),
      db
        .select({
          path: events.path,
          count: sql<number>`count(*)::int`,
        })
        .from(events)
        .where(eq(events.type, "page_view"))
        .groupBy(events.path)
        .orderBy(sql`count(*) desc`)
        .limit(10),
      db.select().from(events).orderBy(desc(events.createdAt)).limit(20),
      db.select({ count: sql<number>`count(*)::int` }).from(orders),
      db
        .select({ count: sql<number>`count(*)::int` })
        .from(orders)
        .where(eq(orders.status, "pending")),
    ]);

    return NextResponse.json({
      totalEvents: totalEvents[0]?.count ?? 0,
      pageViews7d: pageViews7d[0]?.count ?? 0,
      purchases7d: purchases7d[0]?.count ?? 0,
      purchases30d: purchases30d[0]?.count ?? 0,
      revenue30d: revenue30d[0]?.sum ?? 0,
      topPages: topPages,
      recentEvents: recentEvents,
      ordersCount: ordersCount[0]?.count ?? 0,
      pendingOrders: pendingOrders[0]?.count ?? 0,
    });
  }

  return NextResponse.json({ error: "Invalid action" }, { status: 400 });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { type, name, path, properties, sessionId, referrer } = body;

    if (!type || !name || !path) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    await db.insert(events).values({
      type,
      name,
      path,
      properties: properties ?? {},
      sessionId: sessionId ?? null,
      userAgent: req.headers.get("user-agent"),
      referrer: referrer ?? req.headers.get("referer"),
    });

    return NextResponse.json({ ok: true });
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 500 });
  }
}
