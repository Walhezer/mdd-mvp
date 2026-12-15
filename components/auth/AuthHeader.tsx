import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

/**
 * Shared navigation header for login and registration pages.
 * Displays the top logo bar on desktop and a back link to the home page.
 */
export function AuthHeader() {
    return (
        <>
            <header className="hidden h-20 w-full items-center border-b border-black px-6 md:flex">
                <Link href="/" aria-label="Retour à l'accueil MDD">
                    <Image
                        src="/logo.png"
                        alt="MDD - Monde de Dév"
                        width={140}
                        height={81}
                        priority
                        className="h-14 w-auto"
                    />
                </Link>
            </header>

            <div className="mx-auto flex h-16 w-full max-w-5xl items-center px-6 md:h-auto md:pt-6">        <Link
                href="/"
                aria-label="Retour à l'accueil"
                className="inline-flex items-center text-black transition-opacity hover:opacity-70"
            >
                <ArrowLeft className="h-7 w-7" />
            </Link>
            </div>
        </>
    );
}