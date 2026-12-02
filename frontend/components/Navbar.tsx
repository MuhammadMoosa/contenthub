"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavbarProps {
  email?: string;
  onLogout: () => void;
}

const links = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/articles", label: "Articles" },
];

export function Navbar({ email, onLogout }: NavbarProps) {
  const pathname = usePathname();

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-4">
        <div className="flex items-center gap-6">
          <Link href="/dashboard" className="text-lg font-semibold text-slate-900">
            ContentHub
          </Link>
          <nav className="flex gap-3 text-sm">
            {links.map((link) => {
              const active = pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={
                    active
                      ? "font-medium text-slate-900"
                      : "text-slate-500 hover:text-slate-800"
                  }
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>
        <div className="flex items-center gap-3 text-sm text-slate-600">
          {email ? <span className="hidden sm:inline">{email}</span> : null}
          <button
            type="button"
            onClick={onLogout}
            className="rounded-md border border-slate-300 px-3 py-1.5 hover:bg-slate-50"
          >
            Log out
          </button>
        </div>
      </div>
    </header>
  );
}
