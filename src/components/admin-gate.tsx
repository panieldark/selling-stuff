"use client";

import { useState } from "react";

export function AdminGate() {
  const [passcode, setPasscode] = useState("");
  const [error, setError] = useState("");

  async function unlock() {
    const response = await fetch("/api/admin/session", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ passcode }),
    });

    if (!response.ok) {
      setError("Wrong passcode.");
      return;
    }

    window.location.reload();
  }

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center gap-6 px-6">
      <div className="space-y-2">
        <p className="text-[10px] uppercase tracking-[0.24em] text-zinc-400">Admin</p>
        <h1 className="text-3xl font-medium tracking-[-0.04em] text-black">Enter passcode</h1>
      </div>
      <input
        type="password"
        value={passcode}
        onChange={(event) => setPasscode(event.target.value)}
        className="h-12 border border-zinc-200 px-4 outline-none focus:border-black"
      />
      <button
        type="button"
        onClick={unlock}
        className="h-12 bg-black px-5 text-[11px] uppercase tracking-[0.28em] text-white"
      >
        Unlock
      </button>
      {error ? <p className="text-sm text-red-600">{error}</p> : null}
    </div>
  );
}
