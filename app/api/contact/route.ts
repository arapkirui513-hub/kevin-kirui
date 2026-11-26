import { NextResponse } from "next/server";
import { isIP } from "node:net";

import { limitContactSubmission } from "@/lib/contact-rate-limit";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type ClientIdentifier = {
  value: string;
  isFallback: boolean;
  source: "x-forwarded-for:last" | "x-real-ip" | "shared-fallback";
  forwardedForEntries: number;
  selectedMatchesFirstForwardedEntry: boolean | null;
};

function getClientIdentifier(request: Request): ClientIdentifier {
  const forwardedFor = request.headers.get("x-forwarded-for");

  if (forwardedFor !== null) {
    const forwardedIps = forwardedFor.split(",").map((ip) => ip.trim());
    const forwardedIp = forwardedIps.at(-1) ?? "";

    return isIP(forwardedIp)
      ? {
          value: forwardedIp,
          isFallback: false,
          source: "x-forwarded-for:last",
          forwardedForEntries: forwardedIps.length,
          selectedMatchesFirstForwardedEntry: forwardedIp === forwardedIps[0],
        }
      : {
          value: "unknown",
          isFallback: true,
          source: "shared-fallback",
          forwardedForEntries: forwardedIps.length,
          selectedMatchesFirstForwardedEntry: null,
        };
  }

  const realIp = request.headers.get("x-real-ip")?.trim() ?? "";

  return isIP(realIp)
    ? {
        value: realIp,
        isFallback: false,
        source: "x-real-ip",
        forwardedForEntries: 0,
        selectedMatchesFirstForwardedEntry: null,
      }
    : {
        value: "unknown",
        isFallback: true,
        source: "shared-fallback",
        forwardedForEntries: 0,
        selectedMatchesFirstForwardedEntry: null,
      };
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
    if (process.env.VERCEL_ENV === "preview") {
      console.info("Contact IP diagnostic:", {
        source: clientIdentifier.source,
        forwardedForEntries: clientIdentifier.forwardedForEntries,
        selectedMatchesFirstForwardedEntry:
          clientIdentifier.selectedMatchesFirstForwardedEntry,
        isFallback: clientIdentifier.isFallback,
      });
    }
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

  // Dry-run mode for Preview smoke tests: validation and rate limiting
  // still run, but no email is sent. Ignored in Production so a stray
  // variable cannot silently drop real messages.
  if (
    process.env.CONTACT_DRY_RUN === "1" &&
    process.env.VERCEL_ENV !== "production"
  ) {
    return NextResponse.json({ ok: true, dryRun: true });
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
