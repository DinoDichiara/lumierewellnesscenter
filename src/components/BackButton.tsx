"use client";

import { useRouter } from "next/navigation";

export default function BackButton() {
  const router = useRouter();

  return (
    <button
      onClick={() => router.back()}
      aria-label="Go back"
      className="md:hidden fixed left-4 flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-semibold uppercase tracking-wide transition-all"
      style={{
        top: "72px",
        zIndex: 110,
        background: "var(--color-bg, #fbf9ea)",
        border: "1.5px solid var(--color-primary, #d1ba9d)",
        color: "var(--color-muted, #7a6a62)",
        boxShadow: "0 2px 12px rgba(58,46,40,0.12)",
      }}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M19 12H5" />
        <path d="M12 19l-7-7 7-7" />
      </svg>
      Back
    </button>
  );
}
