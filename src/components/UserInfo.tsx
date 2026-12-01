import Link from "next/link";
import UserMenu from "./UserMenu";

export interface SessionUser {
  name: string;
  email: string;
  image?: string | null;
}

interface UserInfoProps {
  user: SessionUser | null;
}

/**
 * Server-rendered authentication area. The user comes from the server session,
 * so the avatar/name are correct in the first paint and always reflect the
 * cookie state after sign-in, sign-out, or a profile update.
 */
const UserInfo = ({ user }: UserInfoProps) => {
  if (!user) {
    return (
      <nav aria-label="Authentication" className="flex shrink-0 items-center gap-2">
        <Link
          href="/sign-in"
          className="rounded-lg px-2 py-2 text-sm font-medium text-gray-700 transition-colors hover:text-green-700 sm:px-3"
        >
          সাইন ইন
        </Link>
        <Link
          href="/sign-up"
          className="rounded-lg bg-green-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-green-800"
        >
          সাইন আপ
        </Link>
      </nav>
    );
  }

  return <UserMenu name={user.name} email={user.email} image={user.image} />;
};

export default UserInfo;
