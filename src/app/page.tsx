"use client";

import { useEffect, useState } from "react";
import ClipCard from "@/components/ClipCard";
import FilterBar from "@/components/FilterBar";

interface Clip {
  id: string;
  title: string;
  videoPath: string;
  category: string;
  league: string;
  round: number;
  homeTeam?: string | null;
  awayTeam?: string | null;
  uploadedAt: string;
  conclusion?: { technicalDecision: string } | null;
}

export default function HomePage() {
  const [clips, setClips] = useState<Clip[]>([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("");
  const [league, setLeague] = useState("");
  const [round, setRound] = useState("");

  useEffect(() => {
    const params = new URLSearchParams();
    if (category) params.set("category", category);
    if (league) params.set("league", league);
    if (round) params.set("round", round);

    setLoading(true);
    fetch(`/api/clips?${params}`)
      .then((r) => r.json())
      .then((d) => setClips(d.clips))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [category, league, round]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Klipp</h1>
        <p className="text-gray-400">
          Se og analyser kampsituasjoner fra norsk fotball
        </p>
      </div>

      <FilterBar
        category={category}
        league={league}
        round={round}
        onCategoryChange={setCategory}
        onLeagueChange={setLeague}
        onRoundChange={setRound}
      />

      {loading ? (
        <div className="flex justify-center py-20">
          <div className="w-8 h-8 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : clips.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-gray-500 text-lg">Ingen klipp funnet</p>
          <p className="text-gray-600 text-sm mt-2">
            Prøv å endre filtrene eller kom tilbake senere
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {clips.map((clip) => (
            <ClipCard key={clip.id} clip={clip} />
          ))}
        </div>
      )}
    </div>
  );
}
