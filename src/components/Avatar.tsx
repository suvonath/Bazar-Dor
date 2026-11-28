"use client";

import { useState } from "react";

type AvatarSize = "sm" | "md" | "lg";

const SIZE_CLASSES: Record<AvatarSize, string> = {
  sm: "h-9 w-9 text-sm",
  md: "h-10 w-10 text-base",
  lg: "h-12 w-12 text-lg",
};

const UserIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M12 12a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9Zm0 2c-4.42 0-8 2.24-8 5v1h16v-1c0-2.76-3.58-5-8-5Z" />
  </svg>
);

interface AvatarProps {
  name?: string | null;
  image?: string | null;
  size?: AvatarSize;
  className?: string;
}

/**
 * Profile picture with a guaranteed visible fallback:
 * photo -> first letter of the name -> generic user icon.
 * If the photo URL fails to load, it also falls back instead of showing a
 * broken/blank image.
 */
const Avatar = ({
  name,
  image,
  size = "sm",
  className = "",
}: AvatarProps) => {
  // Track the failed URL instead of a boolean, so a new image URL
  // automatically gets a fresh chance without a state-resetting effect.
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const showImage = Boolean(image) && failedSrc !== image;

  const initial = name?.trim().charAt(0).toUpperCase();

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-green-100 font-semibold text-green-700 ${SIZE_CLASSES[size]} ${className}`}
    >
      {showImage && image ? (
        // eslint-disable-next-line @next/next/no-img-element -- avatar URL can come from any auth provider
        <img
          src={image}
          alt={name ?? "ব্যবহারকারী"}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover"
          onError={() => setFailedSrc(image)}
        />
      ) : initial ? (
        <span aria-hidden="true">{initial}</span>
      ) : (
        <UserIcon className="h-2/3 w-2/3" />
      )}
    </span>
  );
};

export default Avatar;
