"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

type User = { id: string; name: string; email: string; role: string } | null;

export default function Navbar() {
  const [user, setUser] = useState<User>(null);
  const router = useRouter();

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((d) => setUser(d.user))
      .catch(() => {});
  }, []);

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    router.refresh();
  }

  return (
    <nav className="bg-[#0d1117] border-b border-gray-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full border-2 border-emerald-500 flex items-center justify-center text-xs font-bold text-emerald-400">
            NFF
          </div>
          <span className="text-white font-semibold text-lg hidden sm:block">
            Faglig Opplæring
          </span>
        </Link>

        <div className="flex items-center gap-6">
          <Link
            href="/"
            className="text-gray-300 hover:text-white transition-colors"
          >
            Klipp
          </Link>
          {user?.role === "admin" && (
            <Link
              href="/admin"
              className="text-emerald-400 border border-emerald-500 rounded-full px-4 py-1.5 text-sm hover:bg-emerald-500/10 transition-colors"
            >
              Admin
            </Link>
          )}
          {user ? (
            <div className="flex items-center gap-3">
              <span className="text-gray-400 text-sm hidden sm:block">
                {user.name}
              </span>
              <button
                onClick={handleLogout}
                className="text-gray-400 hover:text-white text-sm"
              >
                Logg ut
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className="text-gray-300 hover:text-white transition-colors text-sm"
            >
              Logg inn
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
