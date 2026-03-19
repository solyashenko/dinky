import { NextResponse } from "next/server";
import { z } from "zod";

const trafficOptions = ["Google Ads", "Meta Ads", "TikTok Ads", "Other"] as const;
const monthlySpendOptions = ["€10k–€30k", "€30k–€70k", "€70k–€150k", "€150k+"] as const;
const shopifyOptions = ["Shopify", "Other", "Not sure"] as const;

const schema = z.object({
  fullName: z.string().min(2),
  email: z.string().email(),
  company: z.string().min(2),
  website: z.string().url(),
  trafficSources: z.array(z.enum(trafficOptions as unknown as [string, ...string[]])).min(1).max(3),
  monthlySpend: z.enum(monthlySpendOptions as unknown as [string, ...string[]]),
  platform: z.enum(shopifyOptions as unknown as [string, ...string[]]),
  notes: z.string().optional(),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: parsed.error.flatten() },
        { status: 400 }
      );
    }

    // Production note: replace this with your CRM/email/queue integration.
    console.log("audit-request:", parsed.data);

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}

