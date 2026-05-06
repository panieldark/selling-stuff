"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";

export function InquiryForm({
  itemId,
  itemSlug,
}: {
  itemId: string;
  itemSlug: string;
}) {
  const router = useRouter();
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    buyerName: "",
    contactType: "email",
    contactValue: "",
    note: "",
  });

  const notePlaceholder = useMemo(
    () =>
      form.contactType === "email"
        ? "Short note, preferred pickup timing, or anything useful."
        : "IG handle is enough. Add a note if you want.",
    [form.contactType],
  );

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setError("");

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ itemId, ...form }),
      });

      if (!response.ok) {
        const body = (await response.json()) as { error?: string };
        throw new Error(body.error ?? "Unable to send inquiry.");
      }

      const body = (await response.json()) as { token: string };
      const key = "sale-inquiries";
      const existing = JSON.parse(window.localStorage.getItem(key) ?? "[]") as string[];
      const next = Array.from(new Set([...existing, body.token]));
      window.localStorage.setItem(key, JSON.stringify(next));
      router.push(`/inquiries/${body.token}?item=${itemSlug}`);
    } catch (submissionError) {
      setStatus("error");
      setError(
        submissionError instanceof Error
          ? submissionError.message
          : "Unable to send inquiry.",
      );
      return;
    }

    setStatus("idle");
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 border-t border-zinc-200 pt-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-2 text-sm">
          <span className="text-[10px] uppercase tracking-[0.24em] text-zinc-400">Name</span>
          <input
            required
            value={form.buyerName}
            onChange={(event) =>
              setForm((current) => ({ ...current, buyerName: event.target.value }))
            }
            className="h-11 w-full border border-zinc-200 px-3 outline-none transition focus:border-black"
          />
        </label>

        <label className="space-y-2 text-sm">
          <span className="text-[10px] uppercase tracking-[0.24em] text-zinc-400">Contact</span>
          <div className="grid grid-cols-[120px_1fr] gap-2">
            <select
              value={form.contactType}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  contactType: event.target.value as "email" | "instagram",
                }))
              }
              className="h-11 border border-zinc-200 bg-white px-3 uppercase tracking-[0.16em] outline-none focus:border-black"
            >
              <option value="email">Email</option>
              <option value="instagram">Instagram</option>
            </select>
            <input
              required
              value={form.contactValue}
              onChange={(event) =>
                setForm((current) => ({ ...current, contactValue: event.target.value }))
              }
              placeholder={form.contactType === "email" ? "name@email.com" : "@handle"}
              className="h-11 border border-zinc-200 px-3 outline-none transition focus:border-black"
            />
          </div>
        </label>
      </div>

      <label className="space-y-2 text-sm">
        <span className="text-[10px] uppercase tracking-[0.24em] text-zinc-400">Note</span>
        <textarea
          rows={4}
          value={form.note}
          onChange={(event) => setForm((current) => ({ ...current, note: event.target.value }))}
          placeholder={notePlaceholder}
          className="w-full border border-zinc-200 px-3 py-3 outline-none transition focus:border-black"
        />
      </label>

      <div className="flex items-center justify-between gap-4">
        <p className="max-w-sm text-[12px] leading-5 text-zinc-500">
          You&apos;ll get a private status page after sending this. No phone number needed.
        </p>
        <button
          type="submit"
          disabled={status === "loading"}
          className="h-11 min-w-40 bg-black px-5 text-[11px] uppercase tracking-[0.28em] text-white transition hover:bg-zinc-800 disabled:opacity-60"
        >
          {status === "loading" ? "Sending" : "Inquire"}
        </button>
      </div>

      {error ? <p className="text-sm text-red-600">{error}</p> : null}
    </form>
  );
}
