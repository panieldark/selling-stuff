import { NextResponse } from "next/server";
import { z } from "zod";

import { createInquiry } from "@/db/queries";

const inquirySchema = z.object({
  itemId: z.string().min(1),
  buyerName: z.string().min(2),
  contactType: z.enum(["email", "instagram"]),
  contactValue: z.string().min(3),
  note: z.string().default(""),
});

export async function POST(request: Request) {
  const payload = inquirySchema.safeParse(await request.json());

  if (!payload.success) {
    return NextResponse.json({ error: "Invalid inquiry." }, { status: 400 });
  }

  const inquiry = await createInquiry(payload.data);
  return NextResponse.json({ token: inquiry.accessToken });
}
