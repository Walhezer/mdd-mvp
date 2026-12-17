import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { ThemeCard } from "@/components/themes/ThemeCard";

/**
 * Topics page displaying all available themes and subscription status.
 */
export default async function ThemesPage() {
    const session = await getSession();

    if (!session) {
        redirect("/login");
    }

    const topics = await prisma.topic.findMany({
        orderBy: { name: "asc" },
        include: {
            subscriptions: {
                where: { userId: Number(session.userId) },
                select: { topicId: true },
            },
        },
    });

    return (
        <section aria-label="Liste des thèmes">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {topics.map((topic) => (
                    <ThemeCard
                        key={topic.id}
                        id={topic.id}
                        name={topic.name}
                        description={topic.description}
                        isSubscribed={topic.subscriptions.length > 0}
                    />
                ))}
            </div>
        </section>
    );
}