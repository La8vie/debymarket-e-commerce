import { NextRequest, NextResponse } from "next/server";
import { db } from "@/backend/db";
import { orders } from "@/backend/db/schema";
import { eq } from "drizzle-orm";

const WAVE_API_URL = "https://api.wave.com";
const WAVE_SECRET = process.env.WAVE_API_SECRET;
const WAVE_WEBHOOK_SECRET = process.env.WAVE_WEBHOOK_SECRET;
const WAVE_MERCHANT_ID = process.env.WAVE_MERCHANT_ID;
const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

type InitBody = {
  orderId: number;
  amount: number;
  currency: string;
  phone?: string;
};

export async function POST(req: NextRequest) {
  if (!WAVE_SECRET || !WAVE_MERCHANT_ID) {
    return NextResponse.json({
      mode: "simulation",
      message: "Wave API non configurée. Paiement simulé.",
    });
  }

  try {
    const body = (await req.json()) as InitBody;
    const [order] = await db
      .select()
      .from(orders)
      .where(eq(orders.id, body.orderId));

    if (!order) {
      return NextResponse.json({ error: "Commande introuvable" }, { status: 404 });
    }

    const response = await fetch(`${WAVE_API_URL}/v1/checkout_sessions`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${WAVE_SECRET}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        amount: body.amount,
        currency: body.currency,
        merchant_id: WAVE_MERCHANT_ID,
        client_reference: order.reference,
        redirect_url: `${APP_URL}/checkout/success?ref=${encodeURIComponent(order.reference)}&paid=1`,
        cancel_url: `${APP_URL}/checkout?canceled=1`,
        webhook_url: `${APP_URL}/api/payment/wave/callback`,
        metadata: { order_id: String(order.id) },
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      return NextResponse.json({ error: "Wave API error", details: error }, { status: 502 });
    }

    const data = await response.json();
    return NextResponse.json({
      mode: "live",
      checkoutUrl: data.checkout_url ?? data.url,
      sessionId: data.id,
    });
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  const signature = req.headers.get("x-wave-signature");
  const body = await req.text();

  if (WAVE_WEBHOOK_SECRET && signature) {
    // Vérifier la signature en production
  }

  const payload = JSON.parse(body);
  const { event_type, data } = payload;

  if (event_type === "checkout_session.completed" && data?.client_reference) {
    await db
      .update(orders)
      .set({
        paymentStatus: "paid",
        paymentId: data.id,
        paidAt: new Date(),
        status: "confirmed",
      })
      .where(eq(orders.reference, data.client_reference));
  }

  return NextResponse.json({ received: true });
}
