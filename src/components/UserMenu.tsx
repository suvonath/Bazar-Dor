"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Avatar from "./Avatar";
import SignOutButton from "./SignOutButton";

interface UserMenuProps {
  name: string;
  email: string;
  image?: string | null;
}

const ChevronDown = ({ open }: { open: boolean }) => (
  <svg
    viewBox="0 0 20 20"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`h-4 w-4 text-gray-500 transition-transform ${
      open ? "rotate-180" : ""
    }`}
    aria-hidden="true"
  >
    <path d="m6 8 4 4 4-4" />
  </svg>
);

const UserIcon = () => (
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
    <circle cx="12" cy="8" r="3.5" />
    <path d="M5 20a7 7 0 0 1 14 0" />
  </svg>
);

const UserMenu = ({ name, email, image }: UserMenuProps) => {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) {
      return;
    }

    const handlePointerDown = (event: PointerEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={menuRef} className="relative shrink-0">
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="ব্যবহারকারী মেনু"
        onClick={() => setOpen((value) => !value)}
        className="flex max-w-[50vw] items-center gap-2 rounded-lg p-1 pr-2 transition-colors hover:bg-gray-50 sm:max-w-none"
      >
        <Avatar name={name} image={image} size="sm" />
        <span className="truncate text-sm font-semibold text-gray-900">
          {name}
        </span>
        <ChevronDown open={open} />
      </button>

      {open ? (
        <div
          role="menu"
          aria-label="ব্যবহারকারী মেনু"
          className="absolute right-0 z-50 mt-2 w-60 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-lg"
        >
          <div className="px-4 py-3">
            <p className="truncate text-sm font-bold text-gray-900">{name}</p>
            <p className="mt-0.5 truncate text-xs text-gray-500">{email}</p>
          </div>

          <div className="border-t border-gray-100" />

          <Link
            href="/profile"
            role="menuitem"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2 px-4 py-2.5 text-sm text-gray-800 transition-colors hover:bg-gray-50"
          >
            <span className="text-blue-600">
              <UserIcon />
            </span>
            আমার প্রোফাইল
          </Link>

          <div className="border-t border-gray-100" />

          <SignOutButton variant="menu" onSignedOut={() => setOpen(false)} />
        </div>
      ) : null}
    </div>
  );
};

export default UserMenu;
