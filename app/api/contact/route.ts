import { NextRequest, NextResponse } from "next/server";
import { rateLimitContact, rateLimitHeaders } from "@/lib/rate-limit";
import { siteConfig } from "@/lib/site";

export const runtime = "nodejs";

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(request: NextRequest) {
  const limited = await rateLimitContact(request);

  if (!limited.success) {
    return NextResponse.json(
      { error: "Too many contact requests. Please try again later." },
      { status: 429, headers: rateLimitHeaders(limited) },
    );
  }

  try {
    const body = (await request.json()) as {
      name?: string;
      email?: string;
      subject?: string;
      message?: string;
    };

    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim();
    const subject = String(body.subject || "").trim();
    const message = String(body.message || "").trim();

    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: "All fields are required." },
        { status: 400, headers: rateLimitHeaders(limited) },
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { error: "Enter a valid email address." },
        { status: 400, headers: rateLimitHeaders(limited) },
      );
    }

    if (
      name.length > 80 ||
      email.length > 120 ||
      subject.length > 120 ||
      message.length > 2000
    ) {
      return NextResponse.json(
        { error: "One or more fields exceed the allowed length." },
        { status: 400, headers: rateLimitHeaders(limited) },
      );
    }

    // Persist/notify via your preferred provider later (Resend, Postmark, etc.).
    // For now we accept the request after validation + rate limiting and log it.
    console.info("[contact]", {
      to: siteConfig.contactEmail,
      name,
      email,
      subject,
      messageLength: message.length,
      receivedAt: new Date().toISOString(),
    });

    return NextResponse.json(
      { ok: true },
      { headers: rateLimitHeaders(limited) },
    );
  } catch {
    return NextResponse.json(
      { error: "Could not process the contact request." },
      { status: 500, headers: rateLimitHeaders(limited) },
    );
  }
}
