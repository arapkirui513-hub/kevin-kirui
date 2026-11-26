import { NextResponse } from "next/server";
import { isIP } from "node:net";

import { limitContactSubmission } from "@/lib/contact-rate-limit";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type ClientIdentifier = {
  value: string;
  isFallback: boolean;
};

function getClientIdentifier(request: Request): ClientIdentifier {
  const forwardedFor = request.headers.get("x-forwarded-for");

  if (forwardedFor !== null) {
    const forwardedIp = forwardedFor.split(",").at(-1)?.trim() ?? "";

    return isIP(forwardedIp)
      ? { value: forwardedIp, isFallback: false }
      : { value: "unknown", isFallback: true };
  }

  const realIp = request.headers.get("x-real-ip")?.trim() ?? "";

  return isIP(realIp)
    ? { value: realIp, isFallback: false }
    : { value: "unknown", isFallback: true };
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request body." },
      { status: 400 }
    );
  }

  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return NextResponse.json(
      { error: "Invalid request body." },
      { status: 400 }
    );
  }

  const fields = body as Record<string, unknown>;
  const name = typeof fields.name === "string" ? fields.name.trim() : "";
  const email = typeof fields.email === "string" ? fields.email.trim() : "";
  const message =
    typeof fields.message === "string" ? fields.message.trim() : "";
  // Honeypot field. Real visitors never see it, so if it's filled the
  // submission came from a bot. We return a fake success and stop.
  const company =
    typeof fields.company === "string" ? fields.company.trim() : "";

  if (company) {
    return NextResponse.json({ ok: true });
  }

  let rateLimit: Awaited<ReturnType<typeof limitContactSubmission>>;
  try {
    const clientIdentifier = getClientIdentifier(request);
    rateLimit = await limitContactSubmission(
      clientIdentifier.value,
      clientIdentifier.isFallback,
    );
  } catch (error) {
    console.error("Contact form rate limiting failed:", error);
    return NextResponse.json(
      {
        error:
          "The contact form isn't available right now. Please email directly instead.",
      },
      { status: 503 }
    );
  }

  if (!rateLimit.success) {
    return NextResponse.json(
      { error: "Too many messages. Please try again later." },
      {
        status: 429,
        headers: {
          "Retry-After": String(
            Math.max(1, Math.ceil((rateLimit.reset - Date.now()) / 1000))
          ),
        },
      }
    );
  }

  if (!name || name.length > 200) {
    return NextResponse.json(
      { error: "Please enter your name." },
      { status: 400 }
    );
  }

  if (!email || email.length > 320 || !EMAIL_REGEX.test(email)) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  if (!message || message.length < 10 || message.length > 5000) {
    return NextResponse.json(
      { error: "Please enter a message between 10 and 5000 characters." },
      { status: 400 }
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;

  if (!apiKey || !toEmail) {
    console.error(
      "Contact form misconfigured: missing RESEND_API_KEY or CONTACT_TO_EMAIL."
    );
    return NextResponse.json(
      {
        error:
          "The contact form isn't configured yet. Please email directly instead.",
      },
      { status: 500 }
    );
  }

  try {
    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Portfolio Contact Form <onboarding@resend.dev>",
        to: [toEmail],
        reply_to: email,
        subject: `New portfolio message from ${name}`,
        text: `From: ${name} <${email}>\n\n${message}`,
      }),
    });

    if (!resendResponse.ok) {
      const errorBody = await resendResponse.text();
      console.error("Resend API error:", resendResponse.status, errorBody);
      return NextResponse.json(
        {
          error:
            "Something went wrong sending your message. Please try emailing directly.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Contact form send failed:", err);
    return NextResponse.json(
      {
        error:
          "Something went wrong sending your message. Please try emailing directly.",
      },
      { status: 500 }
    );
  }
}
