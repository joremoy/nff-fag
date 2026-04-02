"use client";

import Link from "next/link";
import { getCategoryLabel, getLeagueLabel } from "@/lib/constants";

interface ClipCardProps {
  clip: {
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
  };
}

export default function ClipCard({ clip }: ClipCardProps) {
  return (
    <Link href={`/clips/${clip.id}`} className="group block">
      <div className="bg-[#161b22] rounded-xl overflow-hidden border border-gray-800 hover:border-emerald-500/50 transition-all hover:shadow-lg hover:shadow-emerald-500/5">
        {/* Video thumbnail */}
        <div className="relative aspect-video bg-gray-900">
          <video
            src={clip.videoPath}
            className="w-full h-full object-cover"
            muted
            preload="metadata"
            onMouseOver={(e) => (e.target as HTMLVideoElement).play()}
            onMouseOut={(e) => {
              const v = e.target as HTMLVideoElement;
              v.pause();
              v.currentTime = 0;
            }}
          />
          {clip.conclusion && (
            <div className="absolute top-2 right-2 bg-emerald-500/90 text-white text-xs px-2 py-1 rounded">
              Konklusjon
            </div>
          )}
        </div>

        {/* Info */}
        <div className="p-4">
          <h3 className="text-white font-medium text-sm mb-2 line-clamp-2 group-hover:text-emerald-400 transition-colors">
            {clip.title}
          </h3>
          <div className="flex flex-wrap gap-2">
            <span className="text-xs bg-[#1c2333] text-emerald-400 px-2 py-1 rounded">
              {getCategoryLabel(clip.category)}
            </span>
            <span className="text-xs bg-[#1c2333] text-gray-400 px-2 py-1 rounded">
              {getLeagueLabel(clip.league)}
            </span>
            <span className="text-xs bg-[#1c2333] text-gray-400 px-2 py-1 rounded">
              Runde {clip.round}
            </span>
          </div>
          {clip.homeTeam && clip.awayTeam && (
            <p className="text-gray-500 text-xs mt-2">
              {clip.homeTeam} vs {clip.awayTeam}
            </p>
          )}
        </div>
      </div>
    </Link>
  );
}
