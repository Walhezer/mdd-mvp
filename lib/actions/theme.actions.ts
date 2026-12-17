"use server";

import { revalidatePath } from "next/cache";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export type SubscriptionActionResult = {
    success: boolean;
    error?: string;
};

/**
 * Subscribes the currently authenticated user to a topic.
 *
 * @param topicId - The ID of the topic to subscribe to.
 * @returns An object indicating success or an error message.
 */
export async function subscribeToTopicAction(
    topicId: number
): Promise<SubscriptionActionResult> {
    const session = await getSession();

    if (!session) {
        return { success: false, error: "Vous devez être connecté." };
    }

    try {
        await prisma.subscription.upsert({
            where: {
                userId_topicId: {
                    userId: Number(session.userId),
                    topicId,
                },
            },
            update: {},
            create: {
                userId: Number(session.userId),
                topicId,
            },
        });

        revalidatePath("/themes");
        revalidatePath("/articles");
        revalidatePath("/profile");

        return { success: true };
    } catch (error) {
        console.error("Failed to subscribe to topic:", error);
        return {
            success: false,
            error: "Impossible de s'abonner à ce thème pour le moment.",
        };
    }
}