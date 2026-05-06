import { cookies } from "next/headers";
import { ADMIN_COOKIE } from "@/lib/constants";

export async function isAdminAuthenticated() {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE)?.value;
  return Boolean(token && process.env.ADMIN_PASSCODE && token === process.env.ADMIN_PASSCODE);
}
