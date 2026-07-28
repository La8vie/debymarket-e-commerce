import { NextRequest, NextResponse } from "next/server";
import { db } from "@/backend/db";
import { orders } from "@/backend/db/schema";
import { eq } from "drizzle-orm";

const OM_API_URL = "https://api.orange.com/orange-money-webpay";
const OM_CLIENT_ID = process.env.ORANGE_MONEY_CLIENT_ID;
const OM_CLIENT_SECRET = process.env.ORANGE_MONEY_CLIENT_SECRET;
const OM_MERCHANT_KEY = process.env.ORANGE_MONEY_MERCHANT_KEY;
const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

type InitBody = {
  orderId: number;
  amount: number;
  currency: string;
  phone?: string;
};

async function getAccessToken(): Promise<string | null> {
  if (!OM_CLIENT_ID || !OM_CLIENT_SECRET) return null;
  const creds = Buffer.from(`${OM_CLIENT_ID}:${OM_CLIENT_SECRET}`).toString("base64");
  const res = await fetch(`${OM_API_URL}/dev/oauth/v2/token`, {
    method: "POST",
    headers: {
      Authorization: `Basic ${creds}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: "grant_type=client_credentials",
  });
  if (!res.ok) return null;
  const data = await res.json();
  return data.access_token;
}

export async function POST(req: NextRequest) {
  if (!OM_CLIENT_ID || !OM_CLIENT_SECRET || !OM_MERCHANT_KEY) {
    return NextResponse.json({
      mode: "simulation",
      message: "Orange Money API non configurée. Paiement simulé.",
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

    const token = await getAccessToken();
    if (!token) {
      return NextResponse.json({ error: "Orange token failed" }, { status: 502 });
    }

    const response = await fetch(`${OM_API_URL}/v1/webpayment/init`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        "X-Orange-Money-Merchant-Key": OM_MERCHANT_KEY,
      },
      body: JSON.stringify({
        merchant_key: OM_MERCHANT_KEY,
        currency: "OU",
        order_id: order.reference,
        amount: body.amount,
        return_url: `${APP_URL}/checkout/success?ref=${encodeURIComponent(order.reference)}&paid=1`,
        cancel_url: `${APP_URL}/checkout?canceled=1`,
        notif_url: `${APP_URL}/api/payment/orange/callback`,
        lang: "fr",
        reference: order.reference,
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      return NextResponse.json({ error: "Orange API error", details: error }, { status: 502 });
    }

    const data = await response.json();
    return NextResponse.json({
      mode: "live",
      checkoutUrl: data.payment_url ?? data.url,
      paymentId: data.paymentId ?? data.id,
    });
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  const body = await req.text();
  try {
    const payload = JSON.parse(body);
    const { status, order_id } = payload;

    if (status === "SUCCESS" && order_id) {
      await db
        .update(orders)
        .set({
          paymentStatus: "paid",
          paymentId: payload.paymentId,
          paidAt: new Date(),
          status: "confirmed",
        })
        .where(eq(orders.reference, order_id));
    }
  } catch {}

  return NextResponse.json({ received: true });
}
