"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { getCategoryLabel, getLeagueLabel } from "@/lib/constants";

interface Clip {
  id: string;
  title: string;
  category: string;
  league: string;
  round: number;
  homeTeam?: string | null;
  awayTeam?: string | null;
  uploadedAt: string;
  conclusion?: { id: string } | null;
}

export default function AdminPage() {
  const [clips, setClips] = useState<Clip[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const router = useRouter();

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((d) => {
        if (!d.user || d.user.role !== "admin") {
          router.push("/login");
          return;
        }
        setIsAdmin(true);
      });

    fetch("/api/clips")
      .then((r) => r.json())
      .then((d) => setClips(d.clips))
      .finally(() => setLoading(false));
  }, [router]);

  async function handleDelete(clipId: string) {
    if (!confirm("Er du sikker på at du vil slette dette klippet?")) return;

    await fetch(`/api/clips/${clipId}`, { method: "DELETE" });
    setClips(clips.filter((c) => c.id !== clipId));
  }

  if (!isAdmin) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white">Admin</h1>
          <p className="text-gray-400 mt-1">Administrer klipp og konklusjoner</p>
        </div>
        <Link
          href="/admin/upload"
          className="bg-emerald-600 hover:bg-emerald-700 text-white font-medium px-6 py-2.5 rounded-lg transition-colors flex items-center gap-2"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" />
          </svg>
          Last opp klipp
        </Link>
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <div className="w-8 h-8 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : clips.length === 0 ? (
        <div className="text-center py-20 bg-[#161b22] rounded-xl border border-gray-800">
          <p className="text-gray-500 text-lg">Ingen klipp lastet opp ennå</p>
          <Link
            href="/admin/upload"
            className="text-emerald-400 hover:text-emerald-300 mt-2 inline-block"
          >
            Last opp ditt første klipp
          </Link>
        </div>
      ) : (
        <div className="bg-[#161b22] rounded-xl border border-gray-800 overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-800">
                <th className="text-left text-gray-400 text-xs uppercase tracking-wider px-6 py-4">
                  Tittel
                </th>
                <th className="text-left text-gray-400 text-xs uppercase tracking-wider px-6 py-4">
                  Kategori
                </th>
                <th className="text-left text-gray-400 text-xs uppercase tracking-wider px-6 py-4">
                  Liga
                </th>
                <th className="text-left text-gray-400 text-xs uppercase tracking-wider px-6 py-4">
                  Runde
                </th>
                <th className="text-left text-gray-400 text-xs uppercase tracking-wider px-6 py-4">
                  Konklusjon
                </th>
                <th className="text-right text-gray-400 text-xs uppercase tracking-wider px-6 py-4">
                  Handlinger
                </th>
              </tr>
            </thead>
            <tbody>
              {clips.map((clip) => (
                <tr
                  key={clip.id}
                  className="border-b border-gray-800/50 hover:bg-[#1c2333]"
                >
                  <td className="px-6 py-4">
                    <Link
                      href={`/clips/${clip.id}`}
                      className="text-white hover:text-emerald-400 text-sm"
                    >
                      {clip.title}
                    </Link>
                    {clip.homeTeam && clip.awayTeam && (
                      <p className="text-gray-500 text-xs mt-1">
                        {clip.homeTeam} vs {clip.awayTeam}
                      </p>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-xs bg-[#1c2333] text-emerald-400 px-2 py-1 rounded">
                      {getCategoryLabel(clip.category)}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-400 text-sm">
                    {getLeagueLabel(clip.league)}
                  </td>
                  <td className="px-6 py-4 text-gray-400 text-sm">
                    {clip.round}
                  </td>
                  <td className="px-6 py-4">
                    {clip.conclusion ? (
                      <span className="text-emerald-400 text-xs">Lagt til</span>
                    ) : (
                      <Link
                        href={`/admin/conclusion/${clip.id}`}
                        className="text-yellow-400 hover:text-yellow-300 text-xs"
                      >
                        Legg til
                      </Link>
                    )}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex gap-2 justify-end">
                      <Link
                        href={`/admin/conclusion/${clip.id}`}
                        className="text-gray-400 hover:text-white text-sm px-3 py-1 border border-gray-700 rounded hover:border-gray-500"
                      >
                        Konklusjon
                      </Link>
                      <button
                        onClick={() => handleDelete(clip.id)}
                        className="text-red-400 hover:text-red-300 text-sm px-3 py-1 border border-gray-700 rounded hover:border-red-500"
                      >
                        Slett
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
