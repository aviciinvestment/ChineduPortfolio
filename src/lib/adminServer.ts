import { cookies } from "next/headers";
import { isAdminEmail } from "./adminAuth";

const FIREBASE_API_KEY = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;

export async function requireAdmin() {
  const cookieStore = await cookies();
  const token = cookieStore.get("fb_id_token")?.value;
  if (!token || !FIREBASE_API_KEY) {
    throw new Error("Unauthorized");
  }

  const res = await fetch(
    `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${FIREBASE_API_KEY}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ idToken: token }),
      cache: "no-store",
    }
  );

  if (!res.ok) throw new Error("Unauthorized");
  const data = await res.json();
  const email = data?.users?.[0]?.email;
  if (!isAdminEmail(email)) throw new Error("Unauthorized");
  return { email: String(email).toLowerCase() };
}
