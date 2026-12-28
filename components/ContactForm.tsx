"use client";

import { useState, type FormEvent } from "react";

type Status = "idle" | "submitting" | "success" | "error";

const inputStyles =
  "w-full rounded-card border border-line-strong bg-card-strong px-4 py-3 text-sm text-ink transition-colors duration-200 hover:border-ink/30 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/25";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    const payload = {
      name: formData.get("name"),
      email: formData.get("email"),
      message: formData.get("message"),
      company: formData.get("company"), // honeypot, left empty by real visitors
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        setStatus("error");
        setErrorMessage(data.error ?? "Something went wrong. Please try again.");
        return;
      }

      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
      setErrorMessage(
        "Something went wrong. Please try again, or email directly."
      );
    }
  }

  return (
    <div>
      <div role="status" aria-live="polite" aria-atomic="true">
        {status === "success" ? (
          <div className="mt-6 rounded-card border border-tint-border bg-tint p-5">
            <p className="text-sm font-medium text-brand">
              Message sent. I&apos;ll get back to you soon.
            </p>
            <button
              type="button"
              onClick={() => setStatus("idle")}
              className="mt-3 text-xs font-semibold text-ink underline underline-offset-4 transition-colors hover:text-brand"
            >
              Send another message
            </button>
          </div>
        ) : null}
      </div>

      {status !== "success" ? (
        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          {/* Honeypot field, hidden off-screen. Bots that auto-fill every field
              will fill this one; real visitors never see or reach it. No visible
              label: nothing here should be perceivable, not even briefly. */}
          <div className="absolute left-[-9999px]" aria-hidden="true">
            <input
              type="text"
              id="company"
              name="company"
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          <div>
            <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-ink">
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              autoComplete="name"
              placeholder="Your name"
              required
              maxLength={200}
              className={inputStyles}
            />
          </div>

          <div>
            <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-ink">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              autoComplete="email"
              placeholder="you@company.com"
              required
              maxLength={320}
              className={inputStyles}
            />
          </div>

          <div>
            <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-ink">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              aria-describedby="message-hint"
              placeholder="Share a brief overview of the role, clinical workflow, or system problem..."
              required
              minLength={10}
              maxLength={5000}
              rows={5}
              className={inputStyles}
            />
            <p id="message-hint" className="mt-1.5 text-xs text-ink-subtle">
              Minimum 10 characters.
            </p>
          </div>

          {status === "error" && (
            <p
              role="alert"
              aria-live="assertive"
              className="text-sm font-medium text-red-700 dark:text-red-400"
            >
              {errorMessage}
            </p>
          )}

          <button
            type="submit"
            disabled={status === "submitting"}
            className="inline-flex items-center justify-center rounded-full bg-brand px-6 py-3 text-sm font-semibold text-on-brand transition-colors duration-200 hover:bg-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-canvas disabled:cursor-not-allowed disabled:opacity-60"
          >
            {status === "submitting" ? "Sending..." : "Send message"}
          </button>
        </form>
      ) : null}
    </div>
  );
}
