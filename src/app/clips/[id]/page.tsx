"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import VideoPlayer from "@/components/VideoPlayer";
import ConclusionPanel from "@/components/ConclusionPanel";
import { getCategoryLabel, getLeagueLabel } from "@/lib/constants";

interface Clip {
  id: string;
  title: string;
  description: string;
  videoPath: string;
  category: string;
  league: string;
  round: number;
  matchId?: string | null;
  homeTeam?: string | null;
  awayTeam?: string | null;
  matchDate?: string | null;
  venue?: string | null;
  uploadedAt: string;
  conclusion: {
    technicalDecision: string;
    severity?: string | null;
    correctDecision: boolean;
    explanation: string;
  } | null;
}

export default function ClipPage() {
  const { id } = useParams();
  const router = useRouter();
  const [clip, setClip] = useState<Clip | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/clips/${id}`)
      .then((r) => r.json())
      .then((d) => setClip(d.clip))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <div className="w-8 h-8 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!clip) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-500 text-lg">Klipp ikke funnet</p>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <button
        onClick={() => router.back()}
        className="text-gray-400 hover:text-white mb-6 flex items-center gap-2 text-sm"
      >
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" />
        </svg>
        Tilbake
      </button>

      {/* Clip identifier badge */}
      <div className="mb-4">
        <span className="text-emerald-400 text-sm font-mono">
          {clip.category.toUpperCase()}
        </span>
      </div>

      <h1 className="text-2xl font-bold text-white mb-4">{clip.title}</h1>

      {/* Match info */}
      <div className="flex flex-wrap gap-3 mb-6">
        <span className="text-xs bg-[#1c2333] text-emerald-400 px-3 py-1.5 rounded-full">
          {getCategoryLabel(clip.category)}
        </span>
        <span className="text-xs bg-[#1c2333] text-gray-400 px-3 py-1.5 rounded-full">
          {getLeagueLabel(clip.league)}
        </span>
        <span className="text-xs bg-[#1c2333] text-gray-400 px-3 py-1.5 rounded-full">
          Runde {clip.round}
        </span>
        {clip.homeTeam && clip.awayTeam && (
          <span className="text-xs bg-[#1c2333] text-gray-300 px-3 py-1.5 rounded-full">
            {clip.homeTeam} vs {clip.awayTeam}
          </span>
        )}
        {clip.venue && (
          <span className="text-xs bg-[#1c2333] text-gray-500 px-3 py-1.5 rounded-full">
            {clip.venue}
          </span>
        )}
      </div>

      {/* Video */}
      <VideoPlayer src={clip.videoPath} title={clip.title} />

      {/* Description */}
      {clip.description && (
        <div className="mt-6 bg-[#161b22] rounded-lg p-4 border border-gray-800">
          <p className="text-gray-300 text-sm leading-relaxed">
            {clip.description}
          </p>
        </div>
      )}

      {/* Conclusion */}
      <ConclusionPanel conclusion={clip.conclusion} />
    </div>
  );
}
