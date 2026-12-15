import { SignJWT, jwtVerify } from "jose";
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";

export const SESSION_COOKIE_NAME = "mdd_session";
const SESSION_DURATION_SECONDS = 60 * 60 * 24 * 7; 

export type SessionPayload = {
  userId: string;
  email: string;
  username: string;
};

/**
 * Retrieves and encodes the JWT secret as a Uint8Array (required by `jose`).
 *
 * @throws {Error} If the `JWT_SECRET` environment variable is missing.
 */
function getJwtSecret(): Uint8Array {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error("Missing JWT_SECRET environment variable.");
  }
  return new TextEncoder().encode(secret);
}

/**
 * Hashes a plain-text password using bcrypt (cost factor 10).
 *
 * @param password - Plain-text password to hash.
 * @returns The resulting bcrypt hash.
 */
export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10);
}

/**
 * Compares a plain-text password against a stored bcrypt hash.
 *
 * @param password - Plain-text password provided by the user.
 * @param hashedPassword - Stored bcrypt hash from the database.
 * @returns `true` if the password matches, `false` otherwise.
 */
export async function verifyPassword(
  password: string,
  hashedPassword: string
): Promise<boolean> {
  return bcrypt.compare(password, hashedPassword);
}

/**
 * Signs a JWT (HS256) containing the minimal session payload.
 *
 * @param payload - Authenticated user claims to embed in the token.
 * @returns A signed JWT string.
 */
export async function signSessionToken(
  payload: SessionPayload
): Promise<string> {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${SESSION_DURATION_SECONDS}s`)
    .sign(getJwtSecret());
}

/**
 * Verifies a JWT signature and expiration.
 * Silently returns `null` when invalid or expired to simplify guard checks.
 *
 * @param token - Raw JWT string from the session cookie.
 * @returns The verified session payload, or `null` if invalid.
 */
export async function verifySessionToken(
  token: string
): Promise<SessionPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getJwtSecret());
    if (
      typeof payload.userId !== "string" ||
      typeof payload.email !== "string" ||
      typeof payload.username !== "string"
    ) {
      return null;
    }
    return {
      userId: payload.userId,
      email: payload.email,
      username: payload.username,
    };
  } catch {
    return null;
  }
}

/**
 * Creates a user session by signing a JWT and storing it in a secure cookie.
 * Uses `httpOnly` (XSS protection), `sameSite: "lax"` (CSRF mitigation),
 * and `secure` in production only.
 *
 * @param payload - Authenticated user claims to store in the session.
 */
export async function createSession(payload: SessionPayload): Promise<void> {
  const token = await signSessionToken(payload);
  const cookieStore = await cookies();

  cookieStore.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_DURATION_SECONDS,
  });
}

/** Clears the session cookie to log the user out. */
export async function deleteSession(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE_NAME);
}

/**
 * Reads and verifies the current session cookie.
 *
 * @returns The authenticated user's session payload, or `null` if unauthenticated.
 */
export async function getSession(): Promise<SessionPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!token) return null;
  return verifySessionToken(token);
}