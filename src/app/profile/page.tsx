import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { updateProfileAction } from "@/app/actions/auth";
import { getSessionUser } from "@/lib/auth";
import Avatar from "@/components/Avatar";
import SignOutButton from "@/components/SignOutButton";

export const metadata: Metadata = {
  title: "আমার প্রোফাইল | বাজার দর",
};

export default async function ProfilePage() {
  const user = await getSessionUser();

  if (!user) {
    redirect("/sign-in?reason=protected");
  }

  return (
    <main className="flex-1 bg-[#f2f6f2]">
      <div className="mx-auto w-full max-w-[460px] px-4 py-10">
        <h1 className="text-lg font-bold text-gray-900">আমার প্রোফাইল</h1>
        <p className="mt-1 text-xs text-gray-500">
          আপনার অ্যাকাউন্টের তথ্য এখানে দেখুন।
        </p>

        <div className="mt-5 rounded-xl border border-gray-200 bg-white p-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex min-w-0 items-center gap-3">
              <Avatar
                name={user.name}
                image={user.image}
                size="lg"
                className="text-lg"
              />

              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-gray-900">
                  {user.name}
                </p>
                <p className="truncate text-xs text-gray-500">{user.email}</p>
              </div>
            </div>

            <SignOutButton variant="outline" className="shrink-0" />
          </div>
        </div>

        <div className="mt-4 rounded-xl border border-gray-200 bg-white p-5">
          <h2 className="text-sm font-bold text-gray-900">তথ্য</h2>

          <form action={updateProfileAction} className="mt-4">
            <label
              htmlFor="name"
              className="block text-xs font-medium text-gray-600"
            >
              নাম
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              defaultValue={user.name}
              placeholder="আপনার নাম"
              className="mt-1.5 w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-900 placeholder-gray-400 transition focus:border-green-700 focus:outline-none focus:ring-2 focus:ring-green-700/20"
            />

            <button
              type="submit"
              className="mt-4 w-full rounded-lg bg-green-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-green-800"
            >
              আপডেট
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
