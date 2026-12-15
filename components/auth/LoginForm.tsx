"use client";

import { useActionState } from "react";
import { loginAction, type AuthActionState } from "../../lib/actions/auth.actions";

const initialState: AuthActionState = {};

/**
 * Client login form wired to `loginAction` via React's `useActionState`.
 */
export function LoginForm() {
    const [state, formAction, isPending] = useActionState(
        loginAction,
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
                <label htmlFor="identifier" className="text-base leading-none font-normal text-black">
                    E-mail ou nom d&apos;utilisateur
                </label>
                <input
                    id="identifier"
                    name="identifier"
                    type="text"
                    autoComplete="username"
                    required
                    aria-invalid={Boolean(state.fieldErrors?.identifier)}
                    className="h-12 w-full rounded-lg border border-black px-3 text-base text-black outline-none focus:ring-2 focus:ring-primary"
                />
                {state.fieldErrors?.identifier && (
                    <p className="text-xs text-red-600">
                        {state.fieldErrors.identifier[0]}
                    </p>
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
                    autoComplete="current-password"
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
                {isPending ? "Connexion..." : "Se connecter"}
            </button>
        </form>
    );
}