import { z } from "zod";

/**
 * MDD password policy validation schema:
 * at least 8 characters, including 1 lowercase, 1 uppercase, 1 digit, and 1 special character.
 */
export const passwordSchema = z
  .string()
  .min(8, "Le mot de passe doit contenir au moins 8 caractères.")
  .regex(/[a-z]/, "Le mot de passe doit contenir au moins une minuscule.")
  .regex(/[A-Z]/, "Le mot de passe doit contenir au moins une majuscule.")
  .regex(/[0-9]/, "Le mot de passe doit contenir au moins un chiffre.")
  .regex(
    /[^a-zA-Z0-9]/,
    "Le mot de passe doit contenir au moins un caractère spécial."
  );

/** Validation schema for user registration. */
export const registerSchema = z.object({
  username: z
    .string()
    .trim()
    .min(3, "Le nom d'utilisateur doit contenir au moins 3 caractères.")
    .max(30, "Le nom d'utilisateur ne peut pas dépasser 30 caractères."),
  email: z.string().trim().email("Adresse e-mail invalide."),
  password: passwordSchema,
});

/**
 * Validation schema for user login.
 * The `identifier` field accepts either an email address or a username.
 */
export const loginSchema = z.object({
  identifier: z
    .string()
    .trim()
    .min(1, "Veuillez saisir votre e-mail ou nom d'utilisateur."),
  password: z.string().min(1, "Veuillez saisir votre mot de passe."),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;