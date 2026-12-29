import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { MAX_DONATION, MIN_DONATION } from "@/lib/donation";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const amount = Number(body?.amount);

  if (!Number.isFinite(amount) || amount < MIN_DONATION || amount > MAX_DONATION) {
    return NextResponse.json({ error: `Enter an amount between $${MIN_DONATION} and $${MAX_DONATION}.` }, { status: 400 });
  }

  try {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || req.nextUrl.origin;

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      submit_type: "donate",
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: "Donation to TestYourMouse",
              description: "Thank you for helping keep the tools free!",
            },
            unit_amount: Math.round(amount * 100), // Convert to cents
          },
          quantity: 1,
        },
      ],
      success_url: `${baseUrl}/pro-tools?donation_success=true`,
      cancel_url: `${baseUrl}/pro-tools?donation_canceled=true`,
      metadata: {
        type: "donation",
      },
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    // Stripe messages can mention the account or part of the API key: log them, don't send them to the visitor
    console.error("Donation error:", error);
    return NextResponse.json({ error: "Donations aren't available right now. Please try again later." }, { status: 502 });
  }
}
