"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAppState } from "@/context/AppState";

const links: {
  href: string;
  label: string;
  disabled?: boolean;
}[] = [
  { href: "/", label: "Archive" },
  { href: "/map", label: "Map" },
  { href: "/sightings", label: "Sightings" },
  { href: "#", label: "Impact", disabled: true },
];

export function TopNav() {
  const pathname = usePathname();
  const { soundMuted, setSoundMuted } = useAppState();

  return (
    <nav className="fixed top-0 z-50 flex w-full items-center justify-between px-6 py-4 font-headline tracking-tight shadow-[0_8px_32px_0_rgba(0,0,0,0.3)] backdrop-blur-xl bg-[#0B1F1A]/40">
      <Link
        href="/"
        className="text-xl font-bold tracking-tighter text-primary transition-opacity hover:opacity-90"
      >
        TheLastEcho
      </Link>
      <div className="hidden items-center gap-8 md:flex">
        {links.map(({ href, label, disabled }) => {
          const active =
            href === "/"
              ? pathname === "/"
              : href !== "#" &&
                (pathname === href || pathname?.startsWith(href + "/"));
          if (disabled) {
            return (
              <span
                key={label}
                className="cursor-not-allowed text-on-background/35"
              >
                {label}
              </span>
            );
          }
          return (
            <Link
              key={href}
              href={href}
              className={
                active
                  ? "border-b-2 border-primary pb-1 text-primary transition-all duration-500 ease-in-out"
                  : "text-on-background/60 transition-all duration-500 ease-in-out hover:text-on-background"
              }
            >
              {label}
            </Link>
          );
        })}
      </div>
      <div className="flex items-center gap-5 text-primary">
        <button
          type="button"
          onClick={() => setSoundMuted(!soundMuted)}
          className="material-symbols-outlined cursor-pointer transition-transform hover:scale-110"
          aria-label={soundMuted ? "Unmute indicator" : "Mute indicator"}
        >
          {soundMuted ? "volume_off" : "volume_up"}
        </button>
        <span className="material-symbols-outlined cursor-pointer transition-transform hover:scale-110">
          account_circle
        </span>
      </div>
    </nav>
  );
}
