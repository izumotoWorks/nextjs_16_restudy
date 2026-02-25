import Image from "next/image";
import { auth } from "@/auth";
import { SignIn, SignOut } from "@/components/auth-components";

export default async function Home() {
  const session = await auth();

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            {session ? `Welcome back, ${session.user?.name}!` : "OAuth2 Login Sample"}
          </h1>
          <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            {session
              ? `You are signed in as ${session.user?.email}.`
              : "Next.js v16 + Auth.js + Keycloak (Local Docker)"}
          </p>
        </div>
        <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
          {session ? (
            <div className="flex flex-col gap-4 sm:flex-row">
              <div className="flex h-12 items-center px-5 rounded-full bg-zinc-100 dark:bg-zinc-800 text-sm">
                Signed in as: {session.user?.name}
              </div>
              <SignOut />
            </div>
          ) : (
            <SignIn />
          )}
          <a
            className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
            href="./Documents/Setup_Guide.md"
          >
            Setup Guide
          </a>
        </div>
      </main>
    </div>
  );
}
