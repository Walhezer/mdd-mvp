import Image from "next/image";
import Link from "next/link";

/**
 * Public landing page displaying the MDD logo and authentication entry points.
 */
export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-start bg-white px-6 pt-20 md:justify-center md:pt-0">
      <div className="flex w-full max-w-md flex-col items-center gap-10">
        <Image
          src="/logo.png"
          alt="MDD - Monde de Dév"
          width={412}
          height={238}
          priority
          className="h-auto w-56 sm:w-80 md:w-103"
        />

        <div className="flex w-full flex-col items-center justify-center gap-4 sm:flex-row sm:gap-8">
          <Link
            href="/login"
            className="inline-flex h-10 w-44 items-center justify-center rounded-lg border border-black bg-white px-6 text-base font-medium text-black transition-colors hover:bg-neutral-100"
          >
            Se connecter
          </Link>
          <Link
            href="/register"
            className="inline-flex h-10 w-44 items-center justify-center rounded-lg border border-black bg-white px-6 text-base font-medium text-black transition-colors hover:bg-neutral-100"
          >
            S&apos;inscrire
          </Link>
        </div>
      </div>
    </main>
  );
}