"use client";

import { useState, useTransition } from "react";
import { subscribeToTopicAction } from "@/lib/actions/theme.actions";

interface ThemeCardProps {
    id: number;
    name: string;
    description: string;
    isSubscribed: boolean;
}

/**
 * Displays a single topic card with its subscribe button.
 */
export function ThemeCard({
    id,
    name,
    description,
    isSubscribed,
}: ThemeCardProps) {
    const [isPending, startTransition] = useTransition();
    const [error, setError] = useState<string | null>(null);

    const handleSubscribe = () => {
        setError(null);
        startTransition(async () => {
            const result = await subscribeToTopicAction(id);
            if (!result.success && result.error) {
                setError(result.error);
            }
        });
    };

    return (
        <article className="flex flex-col justify-between rounded-lg bg-[#F5F5F5] p-4">
            <div>
                <h2 className="mb-3 text-base font-bold text-black">{name}</h2>
                <p className="mb-4 text-sm leading-relaxed text-black">{description}</p>
            </div>

            <div className="flex flex-col items-center gap-2">
                {isSubscribed ? (
                    <button
                        type="button"
                        disabled
                        className="h-10 w-40 cursor-not-allowed rounded-lg bg-[#939393] text-sm font-bold text-white"
                    >
                        Déjà abonné
                    </button>
                ) : (
                    <button
                        type="button"
                        onClick={handleSubscribe}
                        disabled={isPending}
                        className="h-10 w-40 cursor-pointer rounded-lg bg-[#7763C5] text-sm font-bold text-white transition-colors hover:bg-[#6C5CCF] disabled:cursor-wait disabled:opacity-60"
                    >
                        {isPending ? "Abonnement..." : "S'abonner"}
                    </button>
                )}

                {error && (
                    <p role="alert" className="text-xs text-[#A40F0F]">
                        {error}
                    </p>
                )}
            </div>
        </article>
    );
}