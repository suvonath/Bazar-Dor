"use client";

import Link from "next/link";
import { authClient } from "../../lib/auth-client";
import { useRouter } from "next/navigation";
import React, { useState } from "react";

export default function SignUpPage() {
  const router = useRouter();

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Email and password signup
  const onSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ): Promise<void> => {
    e.preventDefault();

    if (loading) return;

    setError("");

    const formData = new FormData(e.currentTarget);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const password = String(formData.get("password") || "");
    const confirmPassword = String(formData.get("confirmPassword") || "");

    if (password !== confirmPassword) {
      setError("পাসওয়ার্ড দুটি মেলেনি। আবার চেষ্টা করুন।");
      return;
    }

    setLoading(true);

    try {
      const user = {
        name,
        email,
        password,
      };

      const { data, error: signUpError } =
        await authClient.signUp.email({
          ...user,
          callbackURL: "/",
        });

      if (signUpError) {
        setError(
          signUpError.message || "রেজিস্ট্রেশন ব্যর্থ হয়েছে।"
        );
        return;
      }

      if (data) {
        router.push("/sign-in?toast=signup");
      }
    } catch {
      setError("কিছু একটা সমস্যা হয়েছে। আবার চেষ্টা করুন।");
    } finally {
      setLoading(false);
    }
  };

  // Google and GitHub OAuth
  const handleOAuth = async (
    provider: "google" | "github"
  ): Promise<void> => {
    if (loading) return;

    setError("");
    setLoading(true);

    try {
      const { error: oauthError } =
        await authClient.signIn.social({
          provider,
          callbackURL: "/",
        });

      if (oauthError) {
        setError(
          oauthError.message || "সোশ্যাল লগইন ব্যর্থ হয়েছে।"
        );
      }
    } catch (err) {
      console.error("Signup error:", err);

      setError(
        err instanceof Error
          ? err.message
          : "কিছু একটা সমস্যা হয়েছে। আবার চেষ্টা করুন।"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="bg-[#f2f6f2] flex flex-col items-center justify-center px-4 py-4">
      <div className="text-center mb-5">
        <h1 className="text-[28px] sm:text-[32px] font-bold text-[#1a1f1c] tracking-tight">
          অ্যাকাউন্ট তৈরি করুন
        </h1>

        <p className="text-sm text-[#6b7280] mt-1.5">
          বিনা খরচে সাইন আপ করে সব বিস্তারিত দাম দেখুন।
        </p>
      </div>

      <div className="w-full max-w-[440px] bg-[#fbfdfb] border border-[#e3eae3] rounded-2xl p-6 sm:p-8 shadow-xs">

        {/* Error Message */}
        {error && (
          <div
            role="alert"
            aria-live="polite"
            className="mb-4 rounded-lg bg-red-50 border border-red-200 px-3.5 py-2.5 text-sm text-red-700"
          >
            {error}
          </div>
        )}

        {/* Signup Form */}
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium text-[#2d3530] mb-1.5"
            >
              নাম
            </label>

            <input
              id="name"
              name="name"
              type="text"
              required
              autoComplete="name"
              placeholder="যেমন: রহিম উদ্দিন"
              className="w-full rounded-lg border border-[#d6ded6] bg-white px-3.5 py-2.5 text-sm text-[#1f2937] placeholder-[#8c948e] focus:border-[#0d823b] focus:outline-none focus:ring-2 focus:ring-[#0d823b]/20 transition"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-[#2d3530] mb-1.5"
            >
              ইমেইল
            </label>

            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@example.com"
              className="w-full rounded-lg border border-[#d6ded6] bg-white px-3.5 py-2.5 text-sm text-[#1f2937] placeholder-[#8c948e] focus:border-[#0d823b] focus:outline-none focus:ring-2 focus:ring-[#0d823b]/20 transition"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-[#2d3530] mb-1.5"
            >
              পাসওয়ার্ড
            </label>

            <div className="relative">
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                required
                minLength={8}
                autoComplete="new-password"
                placeholder="কমপক্ষে ৮ অক্ষর"
                className="w-full rounded-lg border border-[#d6ded6] bg-white px-3.5 py-2.5 pr-16 text-sm text-[#1f2937] placeholder-[#8c948e] focus:border-[#0d823b] focus:outline-none focus:ring-2 focus:ring-[#0d823b]/20 transition"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-[#0d823b] hover:underline cursor-pointer"
                aria-label={
                  showPassword
                    ? "Hide password"
                    : "Show password"
                }
              >
                {showPassword ? "লুকান" : "দেখুন"}
              </button>
            </div>
          </div>

          <div>
            <label
              htmlFor="confirmPassword"
              className="block text-sm font-medium text-[#2d3530] mb-1.5"
            >
              পাসওয়ার্ড নিশ্চিত করুন
            </label>

            <div className="relative">
              <input
                id="confirmPassword"
                name="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                required
                minLength={8}
                autoComplete="new-password"
                placeholder="আবার লিখুন"
                className="w-full rounded-lg border border-[#d6ded6] bg-white px-3.5 py-2.5 pr-16 text-sm text-[#1f2937] placeholder-[#8c948e] focus:border-[#0d823b] focus:outline-none focus:ring-2 focus:ring-[#0d823b]/20 transition"
              />

              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-[#0d823b] hover:underline cursor-pointer"
                aria-label={
                  showConfirmPassword
                    ? "Hide confirm password"
                    : "Show confirm password"
                }
              >
                {showConfirmPassword ? "লুকান" : "দেখুন"}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 rounded-lg bg-[#0d823b] hover:bg-[#0a6b30] active:bg-[#085727] text-white font-semibold text-sm py-3 shadow-md shadow-[#0d823b]/20 transition cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? "অপেক্ষা করুন..." : "অ্যাকাউন্ট তৈরি করুন"}
          </button>
        </form>

        {/* Divider */}
        <div className="relative my-6 flex items-center justify-center">
          <div className="border-t border-[#e2e8e2] w-full" />

          <span className="bg-[#fbfdfb] px-3 text-xs text-[#6b7280]">
            অথবা
          </span>

          <div className="border-t border-[#e2e8e2] w-full" />
        </div>

        {/* Social Login */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* Google */}
          <button
            type="button"
            onClick={() => handleOAuth("google")}
            disabled={loading}
            className="flex items-center justify-center gap-2 rounded-lg border border-[#dce3dc] bg-white hover:bg-gray-50 px-3 py-2.5 text-xs font-semibold text-[#1f2937] transition cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
          >
            <svg
              className="w-4 h-4 shrink-0"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                fill="#4285F4"
                d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
              />
              <path
                fill="#34A853"
                d="M12 24c3.3 0 6.08-1.09 8.1-2.96l-3.88-3.05c-1.1.74-2.51 1.18-4.22 1.18-3.24 0-5.99-2.19-6.97-5.13H1.02v3.14C3.05 21.2 7.24 24 12 24Z"
              />
              <path
                fill="#FBBC05"
                d="M5.03 14.04c-.25-.74-.39-1.54-.39-2.36 0-.82.14-1.62.39-2.36V6.18H1.02C.37 7.47 0 8.93 0 10.48s.37 3.01 1.02 4.3l4.01-3.14Z"
              />
              <path
                fill="#EA4335"
                d="M12 4.75c1.79 0 3.41.62 4.68 1.82l3.51-3.51C18.07 1.19 15.3 0 12 0 7.24 0 3.05 2.8 1.02 6.82l4.01 3.14c.98-2.94 3.73-5.21 6.97-5.21Z"
              />
            </svg>

            <span>Google দিয়ে চালিয়ে যান</span>
          </button>

          {/* GitHub */}
          <button
            type="button"
            onClick={() => handleOAuth("github")}
            disabled={loading}
            className="flex items-center justify-center gap-2 rounded-lg border border-[#dce3dc] bg-white hover:bg-gray-50 px-3 py-2.5 text-xs font-semibold text-[#1f2937] transition cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
          >
            <svg
              className="w-4 h-4 shrink-0 fill-[#181717]"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12Z"
              />
            </svg>

            <span>GitHub দিয়ে চালিয়ে যান</span>
          </button>
        </div>

        {/* Sign In Link */}
        <p className="mt-6 text-center text-xs sm:text-sm text-[#4b5563]">
          অ্যাকাউন্ট আছে?{" "}
          <Link
            href="/sign-in"
            className="font-semibold text-[#0d823b] hover:underline"
          >
            সাইন ইন করুন
          </Link>
        </p>
      </div>

      {/* Back to Home */}
      <Link
        href="/"
        className="mt-6 text-xs sm:text-sm text-[#6b7280] hover:text-[#1f2937] transition"
      >
        ← হোম পেজে ফিরে যান
      </Link>
    </main>
  );
}