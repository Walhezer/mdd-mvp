import type { ReactNode } from "react";
import { Navbar } from "@/components/layout/Navbar";

/**
 * Shared layout for all authenticated pages (/articles, /themes, /profile).
 */
export default function MainLayout({ children }: { children: ReactNode }) {
    return (
        <div className="flex min-h-screen flex-col bg-white">
            <Navbar />
            <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 md:px-8">
                {children}
            </main>
        </div>
    );
}