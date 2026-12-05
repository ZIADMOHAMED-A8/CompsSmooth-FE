"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { initializePaddle, type Environments } from "@paddle/paddle-js";

const clientToken = process.env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN;

/**
 * Must match the backend's Paddle API key. NEXT_PUBLIC_PADDLE_ENV wins if set;
 * otherwise it follows the client token ("test_..." tokens are sandbox).
 */
function getPaddleEnvironment(): Environments {
  const configured = process.env.NEXT_PUBLIC_PADDLE_ENV;
  if (configured === "sandbox" || configured === "production") return configured;
  return clientToken?.startsWith("test_") ? "sandbox" : "production";
}

function Checkout() {
  const hasTransaction = useSearchParams().has("_ptxn");
  const [loadFailed, setLoadFailed] = useState(false);

  const configError = !clientToken
    ? "Checkout is not configured. Please contact support."
    : !hasTransaction
      ? "This checkout link is missing its transaction. Please start again from the plans page."
      : null;

  useEffect(() => {
    if (configError || !clientToken) return;

    // Paddle.js opens the checkout for the ?_ptxn=<transaction id> in the URL by itself.
    initializePaddle({
      environment: getPaddleEnvironment(),
      token: clientToken,
      checkout: {
        settings: {
          successUrl: `${window.location.origin}/checkout/success`,
        },
      },
    }).catch(() => setLoadFailed(true));
  }, [configError]);

  const error =
    configError ?? (loadFailed ? "We couldn't load the secure checkout. Please refresh the page and try again." : null);

  if (!error) {
    return <p className="text-[15px] text-[#52627d]">Opening secure checkout…</p>;
  }

  return (
    <div>
      <p className="text-[15px] text-red-500">{error}</p>
      <Link href="/plans" className="mt-3 inline-block text-[14px] font-medium text-[#c96a00] hover:underline">
        Back to plans
      </Link>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <main className="grid min-h-screen place-items-center px-6 text-center">
      <Suspense fallback={<p className="text-[15px] text-[#52627d]">Opening secure checkout…</p>}>
        <Checkout />
      </Suspense>
    </main>
  );
}
