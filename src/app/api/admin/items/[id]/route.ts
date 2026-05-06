import { NextResponse } from "next/server";
import { z } from "zod";

import { updateItemStatus } from "@/db/queries";
import { isAdminAuthenticated } from "@/lib/admin";

const updateSchema = z.object({
  status: z.enum(["available", "reserved", "sold"]),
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

  await updateItemStatus(id, payload.data.status);
  return NextResponse.json({ ok: true });
}
