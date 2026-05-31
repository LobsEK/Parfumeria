import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, { apiVersion: "2026-05-27.dahlia" });

export async function POST(req: NextRequest) {
  const { items } = await req.json();

  const line_items = items.map((item: { product: { name: string; brand: string; image: string; price: number }; qty: number }) => ({
    price_data: {
      currency: "eur",
      product_data: {
        name: `${item.product.brand} — ${item.product.name}`,
        images: [item.product.image],
      },
      unit_amount: item.product.price,
    },
    quantity: item.qty,
  }));

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],
    line_items,
    mode: "payment",
    success_url: `${req.nextUrl.origin}/eshop?success=1`,
    cancel_url: `${req.nextUrl.origin}/eshop`,
    shipping_address_collection: { allowed_countries: ["SK", "CZ", "AT", "DE"] },
    locale: "sk",
  });

  return NextResponse.json({ url: session.url });
}
