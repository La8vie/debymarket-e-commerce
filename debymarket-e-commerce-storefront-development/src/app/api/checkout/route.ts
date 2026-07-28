import { NextResponse } from "next/server";
import { db } from "@/backend/db";
import { orders, orderItems, products } from "@/backend/db/schema";
import { inArray } from "drizzle-orm";

type Body = {
  fullName: string;
  phone: string;
  email?: string;
  city: string;
  commune: string;
  address: string;
  notes?: string;
  paymentMethod: "cod" | "wave" | "orange_money" | "mtn";
  items: {
    productId: number;
    name: string;
    image: string;
    price: number;
    quantity: number;
    variant?: string;
  }[];
};

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as Body;
    if (!body.items || body.items.length === 0) {
      return NextResponse.json({ ok: false, error: "Panier vide" }, { status: 400 });
    }
    if (!body.fullName || !body.phone || !body.city || !body.commune || !body.address) {
      return NextResponse.json({ ok: false, error: "Informations manquantes" }, { status: 400 });
    }

    // Validate items against DB prices to avoid client-side price tampering
    const ids = body.items.map((i) => i.productId);
    const dbProducts = await db.select().from(products).where(inArray(products.id, ids));
    const priceMap = new Map(dbProducts.map((p) => [p.id, Number(p.price)]));

    let subtotal = 0;
    const validated = body.items.map((i) => {
      const p = priceMap.get(i.productId);
      if (p == null) throw new Error(`Produit indisponible: ${i.name}`);
      const line = p * i.quantity;
      subtotal += line;
      return { ...i, price: p };
    });

    const shipping = subtotal >= 50000 ? 0 : 2000;
    const total = subtotal + shipping;

    const reference = `DBM-${Date.now().toString(36).toUpperCase()}-${Math.floor(Math.random() * 9000 + 1000)}`;

    const [order] = await db
      .insert(orders)
      .values({
        reference,
        fullName: body.fullName,
        phone: body.phone,
        email: body.email || null,
        city: body.city,
        commune: body.commune,
        address: body.address,
        notes: body.notes || null,
        paymentMethod: body.paymentMethod,
        subtotal: subtotal.toFixed(2),
        shipping: shipping.toFixed(2),
        total: total.toFixed(2),
        status: body.paymentMethod === "cod" ? "confirmed" : "pending_payment",
      })
      .returning();

    await db.insert(orderItems).values(
      validated.map((i) => ({
        orderId: order.id,
        productId: i.productId,
        productName: i.name,
        productImage: i.image,
        unitPrice: i.price.toFixed(2),
        quantity: i.quantity,
        variant: i.variant ?? null,
      })),
    );

    return NextResponse.json({ ok: true, reference, orderId: order.id, total });
  } catch (e) {
    return NextResponse.json(
      { ok: false, error: (e as Error).message },
      { status: 500 },
    );
  }
}
