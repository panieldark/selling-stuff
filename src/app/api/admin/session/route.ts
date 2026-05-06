import { cookies } from "next/headers";
import { NextResponse } from "next/server";

import { ADMIN_COOKIE } from "@/lib/constants";

export async function POST(request: Request) {
  const body = (await request.json()) as { passcode?: string };

  if (!process.env.ADMIN_PASSCODE || body.passcode !== process.env.ADMIN_PASSCODE) {
    return NextResponse.json({ error: "Invalid passcode." }, { status: 401 });
  }

  const cookieStore = await cookies();
  cookieStore.set(ADMIN_COOKIE, body.passcode, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
  });

  return NextResponse.json({ ok: true });
}
