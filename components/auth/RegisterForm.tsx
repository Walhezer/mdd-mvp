"use client";

import { useActionState } from "react";
import { registerAction, type AuthActionState } from "../../lib/actions/auth.actions";

const initialState: AuthActionState = {};

/**
 * Client registration form wired to `registerAction` via React's `useActionState`.
 */
export function RegisterForm() {
    const [state, formAction, isPending] = useActionState(
        registerAction,
        initialState
    );

    return (
        <form
            action={formAction}
            noValidate
            className="flex w-full max-w-xs flex-col gap-5"
        >
            {state.error && (
                <p
                    role="alert"
                    className="rounded-md border border-red-300 bg-red-50 px-3 py-2 text-sm text-red-700"
                >
                    {state.error}
                </p>
            )}

            <div className="flex flex-col gap-0.5">
                <label htmlFor="username" className="text-base leading-none font-normal text-black">
                    Nom d&apos;utilisateur
                </label>
                <input
                    id="username"
                    name="username"
                    type="text"
                    autoComplete="username"
                    required
                    aria-invalid={Boolean(state.fieldErrors?.username)}
                    className="h-12 w-full rounded-lg border border-black px-3 text-base text-black outline-none focus:ring-2 focus:ring-primary"
                />
                {state.fieldErrors?.username && (
                    <p className="text-xs text-red-600">
                        {state.fieldErrors.username[0]}
                    </p>
                )}
            </div>

            <div className="flex flex-col gap-0.5">
                <label htmlFor="email" className="text-base leading-none font-normal text-black">
                    Adresse e-mail
                </label>
                <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    aria-invalid={Boolean(state.fieldErrors?.email)}
                    className="h-12 w-full rounded-lg border border-black px-3 text-base text-black outline-none focus:ring-2 focus:ring-primary"
                />
                {state.fieldErrors?.email && (
                    <p className="text-xs text-red-600">{state.fieldErrors.email[0]}</p>
                )}
            </div>

            <div className="flex flex-col gap-0.5">
                <label htmlFor="password" className="text-base leading-none font-normal text-black">
                    Mot de passe
                </label>
                <input
                    id="password"
                    name="password"
                    type="password"
                    autoComplete="new-password"
                    required
                    aria-invalid={Boolean(state.fieldErrors?.password)}
                    className="h-12 w-full rounded-lg border border-black px-3 text-base text-black outline-none focus:ring-2 focus:ring-primary"
                />
                {state.fieldErrors?.password && (
                    <p className="text-xs text-red-600">
                        {state.fieldErrors.password[0]}
                    </p>
                )}
            </div>

            <button
                type="submit"
                disabled={isPending}
                className="mx-auto mt-3 inline-flex h-10 w-40 cursor-pointer items-center justify-center rounded-lg bg-primary px-6 text-base font-bold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
            >
                {isPending ? "Inscription..." : "S'inscrire"}
            </button>
        </form>
    );
}