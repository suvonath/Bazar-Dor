import Link from "next/link";
import { Suspense } from "react";
import Navlinks from "./Navlinks";
import MarqueeSection from "./MarqueeSection";
import UserInfo from "./UserInfo";
import { getSessionUser } from "@/lib/auth";

const BasketIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-5 w-5"
    aria-hidden="true"
  >
    <path d="M4 9h16l-1.4 8.6a2 2 0 0 1-2 1.7H7.4a2 2 0 0 1-2-1.7L4 9Z" />
    <path d="m8.5 9 2.2-4.5M15.5 9l-2.2-4.5" />
    <path d="M9.5 13v3M14.5 13v3" />
  </svg>
);

const Header = async () => {
  const date = new Date().toLocaleDateString("bn-BD", { dateStyle: "full" });
  const user = await getSessionUser();

  return (
    <header className="bg-white">
      <div className="border-b border-gray-100">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-3 py-3 sm:gap-4 sm:px-4">
          <Link href="/" className="flex min-w-0 items-center gap-2.5 sm:gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-green-600 text-white">
              <BasketIcon />
            </span>
            <span className="min-w-0">
              <span className="block text-lg font-bold leading-tight text-gray-900 sm:text-xl">
                বাজার দর
              </span>
              {/* Hidden on phones — the same date is already in the hero. */}
              <span className="hidden text-xs text-gray-500 sm:block">
                {date}
              </span>
            </span>
          </Link>

          <UserInfo
            user={
              user
                ? { name: user.name, email: user.email, image: user.image }
                : null
            }
          />
        </div>
      </div>

      <Suspense fallback={<div className="h-11" />}>
        <Navlinks />
      </Suspense>

      <Suspense fallback={<div className="h-10" />}>
        <MarqueeSection />
      </Suspense>
    </header>
  );
};

export default Header;
