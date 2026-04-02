"use client";

import { CATEGORIES, LEAGUES, ROUNDS } from "@/lib/constants";

interface FilterBarProps {
  category: string;
  league: string;
  round: string;
  onCategoryChange: (v: string) => void;
  onLeagueChange: (v: string) => void;
  onRoundChange: (v: string) => void;
}

export default function FilterBar({
  category,
  league,
  round,
  onCategoryChange,
  onLeagueChange,
  onRoundChange,
}: FilterBarProps) {
  return (
    <div className="flex flex-wrap gap-4 mb-8">
      <select
        value={category}
        onChange={(e) => onCategoryChange(e.target.value)}
        className="bg-[#161b22] border border-gray-700 text-gray-300 rounded-lg px-4 py-2 text-sm focus:border-emerald-500 focus:outline-none"
      >
        <option value="">Alle situasjoner</option>
        {CATEGORIES.map((c) => (
          <option key={c.value} value={c.value}>
            {c.label}
          </option>
        ))}
      </select>

      <select
        value={league}
        onChange={(e) => onLeagueChange(e.target.value)}
        className="bg-[#161b22] border border-gray-700 text-gray-300 rounded-lg px-4 py-2 text-sm focus:border-emerald-500 focus:outline-none"
      >
        <option value="">Alle ligaer</option>
        {LEAGUES.map((l) => (
          <option key={l.value} value={l.value}>
            {l.label}
          </option>
        ))}
      </select>

      <select
        value={round}
        onChange={(e) => onRoundChange(e.target.value)}
        className="bg-[#161b22] border border-gray-700 text-gray-300 rounded-lg px-4 py-2 text-sm focus:border-emerald-500 focus:outline-none"
      >
        <option value="">Alle runder</option>
        {ROUNDS.map((r) => (
          <option key={r} value={r.toString()}>
            Runde {r}
          </option>
        ))}
      </select>

      {(category || league || round) && (
        <button
          onClick={() => {
            onCategoryChange("");
            onLeagueChange("");
            onRoundChange("");
          }}
          className="text-emerald-400 hover:text-emerald-300 text-sm px-3 py-2"
        >
          Nullstill filter
        </button>
      )}
    </div>
  );
}
