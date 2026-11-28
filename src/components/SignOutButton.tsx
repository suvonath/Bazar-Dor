"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";

type SignOutVariant = "outline" | "menu";

interface SignOutButtonProps {
  variant?: SignOutVariant;
  onSignedOut?: () => void;
  className?: string;
}

const VARIANT_CLASSES: Record<SignOutVariant, string> = {
  outline:
    "flex items-center gap-1.5 rounded-lg border border-red-200 px-3 py-1.5 text-xs font-medium text-red-600 transition-colors hover:bg-red-50",
  menu: "flex w-full items-center gap-2 px-4 py-2.5 text-left text-sm text-red-600 transition-colors hover:bg-red-50",
};

const LogoutIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-4 w-4"
    aria-hidden="true"
  >
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
    <path d="m16 17 5-5-5-5M21 12H9" />
  </svg>
);

/**
 * Signs out through the Better Auth client (so the client session store is
 * cleared too) and then refreshes the server-rendered header.
 */
const SignOutButton = ({
  variant = "outline",
  onSignedOut,
  className = "",
}: SignOutButtonProps) => {
  const router = useRouter();
  const [signingOut, setSigningOut] = useState(false);

  const handleSignOut = async () => {
    if (signingOut) {
      return;
    }

    setSigningOut(true);

    try {
      await authClient.signOut();
    } finally {
      onSignedOut?.();
      setSigningOut(false);
      router.replace("/?toast=signout");
      router.refresh();
    }
  };

  return (
    <button
      type="button"
      role={variant === "menu" ? "menuitem" : undefined}
      disabled={signingOut}
      onClick={handleSignOut}
      className={`${VARIANT_CLASSES[variant]} disabled:opacity-60 ${className}`}
    >
      <LogoutIcon />
      {signingOut ? "সাইন আউট হচ্ছে..." : "সাইন আউট"}
    </button>
  );
};

export default SignOutButton;
