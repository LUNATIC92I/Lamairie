import { SignJWT, jwtVerify } from "jose";

export const SESSION_COOKIE = "mdn_session";
export const SESSION_TTL = 60 * 60 * 8; // 8 heures

function key() {
  const secret = process.env.AUTH_SECRET;
  if (!secret || secret.length < 32) throw new Error("AUTH_SECRET manquant ou trop court (32 caractères minimum).");
  return new TextEncoder().encode(secret);
}

export type SessionPayload = { sub: string; role: string; name: string };

export async function signSession(payload: SessionPayload) {
  return new SignJWT({ role: payload.role, name: payload.name })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(payload.sub)
    .setIssuedAt()
    .setExpirationTime(`${SESSION_TTL}s`)
    .sign(key());
}

export async function verifySession(token?: string): Promise<SessionPayload | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, key(), { algorithms: ["HS256"] });
    return { sub: String(payload.sub), role: String(payload.role), name: String(payload.name) };
  } catch {
    return null;
  }
}
