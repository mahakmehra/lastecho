"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const mainNav: { href: string; icon: string; label: string }[] = [
  { href: "/map", icon: "public", label: "Global View" },
  { href: "/sightings", icon: "pets", label: "Species Data" },
];

const secondary: { href: string; icon: string; label: string }[] = [
  { href: "/map", icon: "thermostat", label: "Climate Metrics" },
  { href: "/sightings", icon: "diversity_1", label: "Community" },
];

export function SideNav() {
  const pathname = usePathname();

  return (
    <aside className="group fixed left-0 top-0 z-40 flex h-screen w-20 flex-col bg-[#0B1F1A]/60 pt-24 font-body text-sm font-medium backdrop-blur-2xl transition-all duration-500 hover:w-64">
      <div className="flex flex-col gap-8 px-4">
        <div className="mb-4 flex items-center gap-4 px-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-surface-container-high">
            <span className="material-symbols-outlined text-primary">person</span>
          </div>
          <div>
            <div className="whitespace-nowrap font-bold text-on-surface">
              The Archive
            </div>
            <div className="text-xs text-on-surface-variant">Observer 0842</div>
          </div>
        </div>
        <nav className="flex flex-col gap-2">
          {mainNav.map(({ href, icon, label }) => {
            const active = pathname === href;
            return (
              <Link
                key={href + icon}
                href={href}
                className={`flex items-center gap-4 rounded-xl p-3 transition-all duration-500 ${
                  active
                    ? "border-r-4 border-primary bg-primary/10 text-primary"
                    : "text-on-background/40 hover:bg-primary/5"
                }`}
              >
                <span className="material-symbols-outlined">{icon}</span>
                <span className="whitespace-nowrap opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  {label}
                </span>
              </Link>
            );
          })}
          {secondary.map(({ href, icon, label }) => (
            <Link
              key={href + icon + label}
              href={href}
              className="flex items-center gap-4 rounded-xl p-3 text-on-background/40 transition-all duration-500 hover:bg-primary/5"
            >
              <span className="material-symbols-outlined">{icon}</span>
              <span className="whitespace-nowrap opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                {label}
              </span>
            </Link>
          ))}
        </nav>
        <div className="mt-auto flex flex-col gap-2 pb-12">
          <button
            type="button"
            className="flex items-center gap-4 rounded-xl p-3 text-on-background/40 transition-all duration-500 hover:bg-primary/5"
          >
            <span className="material-symbols-outlined">settings</span>
            <span className="whitespace-nowrap opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              Settings
            </span>
          </button>
          <button
            type="button"
            className="flex items-center gap-4 rounded-xl p-3 text-on-background/40 transition-all duration-500 hover:bg-primary/5"
          >
            <span className="material-symbols-outlined">help</span>
            <span className="whitespace-nowrap opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              Support
            </span>
          </button>
        </div>
      </div>
    </aside>
  );
}
