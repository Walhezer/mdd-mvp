import Image from "next/image";
import { AuthHeader } from "@/components/auth/AuthHeader";
import { RegisterForm } from "@/components/auth/RegisterForm";

/**
 * Registration page for creating a new MDD account.
 */
export default function RegisterPage() {
    return (
        <div className="min-h-screen bg-white">
            <AuthHeader />

            <main className="flex flex-col items-center px-6 pb-12 pt-4 md:pt-8">
                <Image
                    src="/logo.png"
                    alt="MDD - Monde de Dév"
                    width={225}
                    height={130}
                    priority
                    className="mb-4 h-auto w-56 md:hidden"
                />

                <h1 className="mb-6 text-2xl font-normal text-black">Inscription</h1>

                <RegisterForm />
            </main>
        </div>
    );
}