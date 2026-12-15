"use server";

import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { createSession, deleteSession, hashPassword, verifyPassword } from "@/lib/auth";
import { loginSchema, registerSchema } from "@/lib/validations/auth.validation";

export type AuthActionState = {
  error?: string;
  fieldErrors?: Record<string, string[]>;
};

/**
 * Registers a new user, hashes their password, creates a session cookie,
 * and redirects to the articles feed.
 *
 * @param _prevState - Previous form action state (required by `useActionState`).
 * @param formData - Submitted registration form data.
 * @returns Validation or conflict errors if registration fails.
 */
export async function registerAction(
  _prevState: AuthActionState,
  formData: FormData
): Promise<AuthActionState> {
  const rawData = {
    username: formData.get("username"),
    email: formData.get("email"),
    password: formData.get("password"),
  };

  const parsed = registerSchema.safeParse(rawData);
  if (!parsed.success) {
    return {
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const { username, email, password } = parsed.data;
  const normalizedEmail = email.toLowerCase();

  try {
    const existingUser = await prisma.user.findFirst({
      where: {
        OR: [{ email: normalizedEmail }, { username }],
      },
      select: { email: true, username: true },
    });

    if (existingUser) {
      if (existingUser.email === normalizedEmail) {
        return { error: "Cette adresse e-mail est déjà utilisée." };
      }
      return { error: "Ce nom d'utilisateur est déjà pris." };
    }

    const hashedPassword = await hashPassword(password);

    const user = await prisma.user.create({
      data: {
        username,
        email: normalizedEmail,
        password: hashedPassword,
      },
      select: { id: true, email: true, username: true },
    });

    await createSession({
      userId: String(user.id),
      email: user.email,
      username: user.username,
    });
  } catch (error) {
    console.error("registerAction error:", error);
    return { error: "Une erreur est survenue lors de l'inscription." };
  }

  redirect("/articles");
}

/**
 * Authenticates a user by email or username, creates a session cookie,
 * and redirects to the articles feed.
 *
 * @param _prevState - Previous form action state (required by `useActionState`).
 * @param formData - Submitted login form data.
 * @returns Validation or authentication errors if login fails.
 */
export async function loginAction(
  _prevState: AuthActionState,
  formData: FormData
): Promise<AuthActionState> {
  const rawData = {
    identifier: formData.get("identifier"),
    password: formData.get("password"),
  };

  const parsed = loginSchema.safeParse(rawData);
  if (!parsed.success) {
    return {
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const { identifier, password } = parsed.data;

  try {
    const user = await prisma.user.findFirst({
      where: {
        OR: [
          { email: identifier.toLowerCase() },
          { username: identifier },
        ],
      },
      select: { id: true, email: true, username: true, password: true },
    });

    if (!user) {
      return { error: "Identifiants incorrects." };
    }

    const isPasswordValid = await verifyPassword(password, user.password);
    if (!isPasswordValid) {
      return { error: "Identifiants incorrects." };
    }

    await createSession({
      userId: String(user.id),
      email: user.email,
      username: user.username,
    });
  } catch (error) {
    console.error("loginAction error:", error);
    return { error: "Une erreur est survenue lors de la connexion." };
  }

  redirect("/articles");
}

/**
 * Logs out the current user by clearing the session cookie and redirecting home.
 */
export async function logoutAction(): Promise<void> {
  await deleteSession();
  redirect("/");
}