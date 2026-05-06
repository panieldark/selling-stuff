import { NextResponse } from "next/server";
import { z } from "zod";

import { updateInquiryStatus } from "@/db/queries";
import { isAdminAuthenticated } from "@/lib/admin";

const updateSchema = z.object({
  status: z.enum(["new", "reply-soon", "closed"]),
});

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const { id } = await context.params;
  const payload = updateSchema.safeParse(await request.json());

  if (!payload.success) {
    return NextResponse.json({ error: "Invalid payload." }, { status: 400 });
  }

  await updateInquiryStatus(id, payload.data.status);
  return NextResponse.json({ ok: true });
}
