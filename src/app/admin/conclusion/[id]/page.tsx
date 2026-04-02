"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import VideoPlayer from "@/components/VideoPlayer";
import {
  TECHNICAL_DECISIONS,
  SEVERITIES,
  getCategoryLabel,
  getLeagueLabel,
} from "@/lib/constants";

interface Clip {
  id: string;
  title: string;
  videoPath: string;
  category: string;
  league: string;
  round: number;
  conclusion: {
    technicalDecision: string;
    severity?: string | null;
    correctDecision: boolean;
    explanation: string;
  } | null;
}

export default function ConclusionPage() {
  const { id } = useParams();
  const router = useRouter();
  const [clip, setClip] = useState<Clip | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [technicalDecision, setTechnicalDecision] = useState("play_on");
  const [severity, setSeverity] = useState("no_offence");
  const [correctDecision, setCorrectDecision] = useState(true);
  const [explanation, setExplanation] = useState("");

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((d) => {
        if (!d.user || d.user.role !== "admin") router.push("/login");
      });

    fetch(`/api/clips/${id}`)
      .then((r) => r.json())
      .then((d) => {
        setClip(d.clip);
        if (d.clip?.conclusion) {
          setTechnicalDecision(d.clip.conclusion.technicalDecision);
          setSeverity(d.clip.conclusion.severity || "no_offence");
          setCorrectDecision(d.clip.conclusion.correctDecision);
          setExplanation(d.clip.conclusion.explanation || "");
        }
      })
      .finally(() => setLoading(false));
  }, [id, router]);

  async function handleSave() {
    setSaving(true);
    try {
      await fetch(`/api/clips/${id}/conclusion`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          technicalDecision,
          severity,
          correctDecision,
          explanation,
        }),
      });
      router.push("/admin");
    } catch {
      alert("Kunne ikke lagre konklusjon");
    } finally {
      setSaving(false);
    }
  }

  if (loading || !clip) {
    return (
      <div className="flex justify-center py-20">
        <div className="w-8 h-8 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const decisionColors: Record<string, string> = {
    play_on: "bg-blue-600 border-blue-400",
    indirect_fk: "bg-sky-500 border-sky-300",
    direct_fk: "bg-sky-400 border-sky-200",
    penalty: "bg-blue-500 border-blue-300",
  };

  const severityColors: Record<string, string> = {
    no_offence: "bg-cyan-400 border-cyan-300 text-gray-900",
    careless: "bg-green-400 border-green-300 text-gray-900",
    reckless: "bg-yellow-400 border-yellow-300 text-gray-900",
    borderline: "bg-orange-400 border-orange-300 text-gray-900",
    sfp_vc: "bg-red-500 border-red-400 text-white",
  };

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

      <h1 className="text-2xl font-bold text-white mb-2">Legg til konklusjon</h1>
      <div className="flex gap-2 mb-6">
        <span className="text-xs bg-[#1c2333] text-emerald-400 px-2 py-1 rounded">
          {getCategoryLabel(clip.category)}
        </span>
        <span className="text-xs bg-[#1c2333] text-gray-400 px-2 py-1 rounded">
          {getLeagueLabel(clip.league)} - Runde {clip.round}
        </span>
      </div>

      {/* Video preview */}
      <div className="mb-8">
        <VideoPlayer src={clip.videoPath} title={clip.title} />
      </div>

      {/* Technical Decision - styled like UEFA RAP */}
      <div className="mb-8">
        <h2 className="text-white font-bold text-lg mb-4">TEKNISK AVGJØRELSE</h2>
        <div className="flex flex-wrap gap-2">
          {TECHNICAL_DECISIONS.map((d) => (
            <button
              key={d.value}
              onClick={() => setTechnicalDecision(d.value)}
              className={`px-6 py-3 rounded-lg font-medium text-sm transition-all ${
                technicalDecision === d.value
                  ? `${decisionColors[d.value]} text-white ring-2 ring-white shadow-lg`
                  : "bg-[#1c2333] text-gray-400 border border-gray-700 hover:border-gray-500"
              }`}
            >
              {d.label}
            </button>
          ))}
        </div>
      </div>

      {/* Severity - gradient style like UEFA RAP */}
      <div className="mb-8">
        <h2 className="text-white font-bold text-lg mb-4">ALVORLIGHETSGRAD</h2>
        <div className="flex flex-wrap gap-2">
          {SEVERITIES.map((s) => (
            <button
              key={s.value}
              onClick={() => setSeverity(s.value)}
              className={`px-5 py-3 rounded-lg font-medium text-sm transition-all ${
                severity === s.value
                  ? `${severityColors[s.value]} ring-2 ring-white shadow-lg`
                  : "bg-[#1c2333] text-gray-400 border border-gray-700 hover:border-gray-500"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* Correct decision */}
      <div className="mb-8">
        <h2 className="text-white font-bold text-lg mb-4">
          VAR AVGJØRELSEN PÅ BANEN KORREKT?
        </h2>
        <div className="flex gap-3">
          <button
            onClick={() => setCorrectDecision(true)}
            className={`px-8 py-3 rounded-lg font-medium text-sm transition-all ${
              correctDecision
                ? "bg-emerald-600 text-white ring-2 ring-white"
                : "bg-[#1c2333] text-gray-400 border border-gray-700"
            }`}
          >
            Ja, korrekt
          </button>
          <button
            onClick={() => setCorrectDecision(false)}
            className={`px-8 py-3 rounded-lg font-medium text-sm transition-all ${
              !correctDecision
                ? "bg-red-600 text-white ring-2 ring-white"
                : "bg-[#1c2333] text-gray-400 border border-gray-700"
            }`}
          >
            Nei, feil
          </button>
        </div>
      </div>

      {/* Explanation */}
      <div className="mb-8">
        <h2 className="text-white font-bold text-lg mb-4">FORKLARING</h2>
        <textarea
          value={explanation}
          onChange={(e) => setExplanation(e.target.value)}
          rows={5}
          placeholder="Skriv en forklaring på avgjørelsen..."
          className="w-full bg-[#0d1117] border border-gray-700 text-white rounded-lg px-4 py-3 focus:border-emerald-500 focus:outline-none"
        />
      </div>

      {/* Save */}
      <div className="flex gap-4">
        <button
          onClick={handleSave}
          disabled={saving}
          className="bg-emerald-600 hover:bg-emerald-700 text-white font-medium px-8 py-3 rounded-lg transition-colors disabled:opacity-50"
        >
          {saving ? "Lagrer..." : "Lagre konklusjon"}
        </button>
        <button
          onClick={() => router.back()}
          className="text-gray-400 hover:text-white px-6 py-3"
        >
          Avbryt
        </button>
      </div>
    </div>
  );
}
