import { NextResponse } from "next/server";
import { z } from "zod";

const quoteSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  company: z.string().optional(),
  service: z.string().min(1),
  projectType: z.string().min(1),
  budget: z.string().optional(),
  message: z.string().min(10),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = quoteSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: "Validation failed", issues: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { name, email, phone, company, service, projectType, budget, message } = parsed.data;

    // TODO: wire into an email provider (Resend/Postmark) or a CRM webhook.
    // For now the payload is logged and acknowledged.
    console.log("[quote-request]", JSON.stringify({
      name, email, phone, company, service, projectType, budget, message,
      receivedAt: new Date().toISOString(),
    }, null, 2));

    return NextResponse.json(
      {
        ok: true,
        message: "Quote request received. We'll get back to you within one business day.",
        reference: `Q-${Date.now().toString(36).toUpperCase()}`,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request body" },
      { status: 400 }
    );
  }
}
