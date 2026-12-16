"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { logoutAction } from "@/lib/actions/auth.actions";

function ProfileIcon({ isActive }: { isActive: boolean }) {
    return (
        <span
            className={`flex h-12 w-12 items-center justify-center rounded-full bg-[#D9D9D9] transition-colors ${isActive ? "border-[3px] border-[#6C5CCF]" : ""
                }`}
        >
            <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className={isActive ? "text-[#6C5CCF]" : "text-[#5C5C5C]"}
            >
                <circle
                    cx="12"
                    cy="8"
                    r="4"
                    stroke="currentColor"
                    strokeWidth="1.75"
                />
                <path
                    d="M4.5 20c0-3.5 3.358-6 7.5-6s7.5 2.5 7.5 6"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                />
            </svg>
        </span>
    );
}

/**
 * Authenticated navigation bar with responsive mobile drawer.
 */
export function Navbar() {
    const pathname = usePathname();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const isArticlesActive = pathname.startsWith("/articles");
    const isThemesActive = pathname.startsWith("/themes");
    const isProfileActive = pathname.startsWith("/profile");

    const closeMenu = () => setIsMenuOpen(false);

    return (
        <header className="relative w-full border-b border-black bg-white">
            <div className="flex h-16 items-center justify-between px-4 md:h-[94px] md:px-6">
                {/* Logo */}
                <Link href="/articles" className="shrink-0" aria-label="MDD - Accueil">
                    <Image
                        src="/logo.png"
                        alt="Logo MDD"
                        width={140}
                        height={81}
                        priority
                        className="h-12 w-auto md:h-[81px] md:w-[140px]"
                    />
                </Link>

                {/* Desktop navigation */}
                <nav
                    aria-label="Navigation principale"
                    className="hidden items-center gap-6 md:flex"
                >
                    <form action={logoutAction}>
                        <button
                            type="submit"
                            className="cursor-pointer text-sm leading-none font-bold text-[#A40F0F] transition-opacity hover:opacity-80"
                        >
                            Se déconnecter
                        </button>
                    </form>

                    <Link
                        href="/articles"
                        className={`text-xl leading-none font-normal transition-colors hover:text-[#6C5CCF] ${isArticlesActive ? "text-[#6C5CCF]" : "text-black"
                            }`}
                    >
                        Articles
                    </Link>

                    <Link
                        href="/themes"
                        className={`text-xl leading-none font-normal transition-colors hover:text-[#6C5CCF] ${isThemesActive ? "text-[#6C5CCF]" : "text-black"
                            }`}
                    >
                        Thèmes
                    </Link>

                    <Link
                        href="/profile"
                        aria-label="Profil utilisateur"
                        className="ml-2 shrink-0"
                    >
                        <ProfileIcon isActive={isProfileActive} />
                    </Link>
                </nav>

                {/* Mobile burger button */}
                <button
                    type="button"
                    onClick={() => setIsMenuOpen(true)}
                    aria-label="Ouvrir le menu"
                    aria-expanded={isMenuOpen}
                    className="flex cursor-pointer flex-col justify-center gap-1.5 p-2 md:hidden"
                >
                    <span className="block h-0.5 w-6 bg-black" />
                    <span className="block h-0.5 w-6 bg-black" />
                    <span className="block h-0.5 w-6 bg-black" />
                </button>
            </div>

            {/* Mobile drawer */}
            {isMenuOpen && (
                <div className="fixed inset-0 z-50 flex justify-end md:hidden">
                    {/* Backdrop */}
                    <div
                        onClick={closeMenu}
                        aria-hidden="true"
                        className="fixed inset-0 bg-white/60"
                    />

                    {/* Drawer panel */}
                    <aside
                        aria-label="Menu mobile"
                        className="relative z-10 flex h-full w-48 flex-col justify-between border-l border-black bg-white px-5 py-8"
                    >
                        <nav className="flex flex-col items-end gap-5 pt-4">
                            <form action={logoutAction}>
                                <button
                                    type="submit"
                                    onClick={closeMenu}
                                    className="cursor-pointer text-sm leading-none font-bold text-[#A40F0F]"
                                >
                                    Se déconnecter
                                </button>
                            </form>

                            <Link
                                href="/articles"
                                onClick={closeMenu}
                                className={`text-xl leading-none font-normal ${isArticlesActive ? "text-[#6C5CCF]" : "text-black"
                                    }`}
                            >
                                Articles
                            </Link>

                            <Link
                                href="/themes"
                                onClick={closeMenu}
                                className={`text-xl leading-none font-normal ${isThemesActive ? "text-[#6C5CCF]" : "text-black"
                                    }`}
                            >
                                Thèmes
                            </Link>
                        </nav>

                        <div className="flex justify-end">
                            <Link
                                href="/profile"
                                onClick={closeMenu}
                                aria-label="Profil utilisateur"
                            >
                                <ProfileIcon isActive={isProfileActive} />
                            </Link>
                        </div>
                    </aside>
                </div>
            )}
        </header>
    );
}