"use client";

import { FormEvent, useState } from "react";

type Status = "idle" | "loading" | "success" | "error";

export default function EmailCaptureForm({
  source,
  buttonLabel = "Get the free guide",
  placeholder = "you@example.com",
  className = "",
}: {
  source: string;
  buttonLabel?: string;
  placeholder?: string;
  className?: string;
}) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source }),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      setEmail("");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <p className={`rounded-lg bg-brand/10 px-4 py-3 text-sm font-medium text-brand ${className}`}>
        You&apos;re on the list — check your inbox shortly.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={`flex flex-col gap-3 sm:flex-row ${className}`}>
      <label htmlFor={`email-${source}`} className="sr-only">
        Email address
      </label>
      <input
        id={`email-${source}`}
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder={placeholder}
        className="w-full flex-1 rounded-full border border-ink/15 bg-white px-5 py-3 text-sm text-ink placeholder:text-ink/40 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30"
      />
      <button
        type="submit"
        disabled={status === "loading"}
        className="whitespace-nowrap rounded-full bg-amber px-6 py-3 text-sm font-semibold text-ink transition hover:bg-amber-dark disabled:opacity-60"
      >
        {status === "loading" ? "Sending…" : buttonLabel}
      </button>
      {status === "error" && (
        <p className="text-sm text-red-600 sm:absolute">Something went wrong — try again.</p>
      )}
    </form>
  );
}
