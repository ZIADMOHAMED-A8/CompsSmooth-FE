import Link from "next/link";

import { auth } from "@/app/auth";

export async function PublicHeader() {
  const session = await auth();
  const isAuthenticated = !!session?.accessToken;

  return (
    <header className="sticky top-0 z-40 border-b border-[#e4e8ed] bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-[60px] w-full max-w-[1150px] items-center justify-between px-5">
        <Link href="/" className="text-[17px] font-semibold tracking-[-0.03em] text-[#18212f]">
          Comp<span className="text-[#c96a00]">Smooth</span>
        </Link>

        <nav aria-label="Site" className="flex items-center gap-1 text-[13px] font-medium sm:gap-2">
          <Link href="/#how-it-works" className="hidden px-2 text-[#687384] hover:text-[#263241] md:block">
            How it works
          </Link>
          <Link href="/#features" className="hidden px-2 text-[#687384] hover:text-[#263241] md:block">
            Features
          </Link>
          <Link href="/pricing" className="hidden px-2 text-[#687384] hover:text-[#263241] sm:block">
            Pricing
          </Link>

          {isAuthenticated ? (
            <Link
              href="/"
              className="rounded-[5px] bg-[#c96a00] px-3 py-1.5 font-semibold text-white hover:bg-[#b75f00]"
            >
              Open dashboard
            </Link>
          ) : (
            <>
              <Link href="/login" className="rounded-[5px] px-3 py-1.5 text-[#263241] hover:bg-[#f5f6f8]">
                Log in
              </Link>
              <Link
                href="/signup"
                className="rounded-[5px] bg-[#c96a00] px-3 py-1.5 font-semibold text-white hover:bg-[#b75f00]"
              >
                Sign up
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
