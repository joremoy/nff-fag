"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { CATEGORIES, LEAGUES, ROUNDS } from "@/lib/constants";

export default function UploadPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [matchLoading, setMatchLoading] = useState(false);
  const [error, setError] = useState("");

  // Form state
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [league, setLeague] = useState("");
  const [round, setRound] = useState("");
  const [matchId, setMatchId] = useState("");
  const [homeTeam, setHomeTeam] = useState("");
  const [awayTeam, setAwayTeam] = useState("");
  const [matchDate, setMatchDate] = useState("");
  const [venue, setVenue] = useState("");
  const [video, setVideo] = useState<File | null>(null);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((d) => {
        if (!d.user || d.user.role !== "admin") router.push("/login");
      });
  }, [router]);

  async function fetchMatchData() {
    if (!matchId.trim()) return;
    setMatchLoading(true);
    try {
      const res = await fetch(`/api/nff-match?matchId=${encodeURIComponent(matchId)}`);
      const data = await res.json();
      if (data.match) {
        setHomeTeam(data.match.homeTeam || "");
        setAwayTeam(data.match.awayTeam || "");
        setMatchDate(data.match.matchDate || "");
        setVenue(data.match.venue || "");
        if (!title) {
          setTitle(`${data.match.homeTeam} vs ${data.match.awayTeam}`);
        }
      }
    } catch {
      // Match data fetch failed silently
    } finally {
      setMatchLoading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!video) {
      setError("Velg en videofil");
      return;
    }
    setError("");
    setLoading(true);

    const formData = new FormData();
    formData.set("video", video);
    formData.set("title", title);
    formData.set("description", description);
    formData.set("category", category);
    formData.set("league", league);
    formData.set("round", round);
    formData.set("matchId", matchId);
    formData.set("homeTeam", homeTeam);
    formData.set("awayTeam", awayTeam);
    formData.set("matchDate", matchDate);
    formData.set("venue", venue);

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        const data = await res.json();
        setError(data.error || "Opplasting feilet");
        return;
      }

      router.push("/admin");
    } catch {
      setError("Noe gikk galt under opplasting");
    } finally {
      setLoading(false);
    }
  }

  const inputClass =
    "w-full bg-[#0d1117] border border-gray-700 text-white rounded-lg px-4 py-2.5 focus:border-emerald-500 focus:outline-none";

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-white mb-6">Last opp klipp</h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Video file */}
        <div>
          <label className="block text-sm text-gray-400 mb-2">
            Videofil (.mp4)
          </label>
          <div className="border-2 border-dashed border-gray-700 rounded-lg p-8 text-center hover:border-emerald-500/50 transition-colors">
            <input
              type="file"
              accept="video/mp4,video/*"
              onChange={(e) => setVideo(e.target.files?.[0] || null)}
              className="hidden"
              id="video-upload"
            />
            <label htmlFor="video-upload" className="cursor-pointer">
              {video ? (
                <div>
                  <p className="text-emerald-400 font-medium">{video.name}</p>
                  <p className="text-gray-500 text-sm mt-1">
                    {(video.size / 1024 / 1024).toFixed(1)} MB
                  </p>
                </div>
              ) : (
                <div>
                  <svg
                    className="w-12 h-12 text-gray-600 mx-auto mb-3"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M19 7v2.99s-1.99.01-2 0V7h-3s.01-1.99 0-2h3V2h2v3h3v2h-3zm-3 4V8h-3V5H5c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2v-8h-3zM5 19l3-4 2 3 3-4 4 5H5z" />
                  </svg>
                  <p className="text-gray-400">Klikk for å velge video</p>
                  <p className="text-gray-600 text-sm mt-1">.mp4 anbefalt</p>
                </div>
              )}
            </label>
          </div>
        </div>

        {/* Match ID lookup */}
        <div className="bg-[#161b22] rounded-lg p-4 border border-gray-800">
          <label className="block text-sm text-gray-400 mb-2">
            Kampnummer (fra NFF) - valgfritt
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={matchId}
              onChange={(e) => setMatchId(e.target.value)}
              placeholder="F.eks. 123456"
              className={inputClass}
            />
            <button
              type="button"
              onClick={fetchMatchData}
              disabled={matchLoading || !matchId.trim()}
              className="bg-[#1c2333] hover:bg-[#242d3d] text-emerald-400 px-4 py-2 rounded-lg border border-gray-700 transition-colors disabled:opacity-50 whitespace-nowrap"
            >
              {matchLoading ? "Henter..." : "Hent data"}
            </button>
          </div>
          <p className="text-gray-600 text-xs mt-2">
            Lim inn kampnummer for å automatisk fylle ut lagene, dato og arena
          </p>
        </div>

        {/* Title */}
        <div>
          <label className="block text-sm text-gray-400 mb-1">Tittel</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className={inputClass}
            required
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm text-gray-400 mb-1">
            Beskrivelse (valgfritt)
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            className={inputClass}
          />
        </div>

        {/* Category + League + Round */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm text-gray-400 mb-1">
              Type situasjon
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className={inputClass}
              required
            >
              <option value="">Velg...</option>
              {CATEGORIES.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">Liga</label>
            <select
              value={league}
              onChange={(e) => setLeague(e.target.value)}
              className={inputClass}
              required
            >
              <option value="">Velg...</option>
              {LEAGUES.map((l) => (
                <option key={l.value} value={l.value}>
                  {l.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">Runde</label>
            <select
              value={round}
              onChange={(e) => setRound(e.target.value)}
              className={inputClass}
              required
            >
              <option value="">Velg...</option>
              {ROUNDS.map((r) => (
                <option key={r} value={r.toString()}>
                  Runde {r}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Match details (manual or auto-filled) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-gray-400 mb-1">
              Hjemmelag
            </label>
            <input
              type="text"
              value={homeTeam}
              onChange={(e) => setHomeTeam(e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">
              Bortelag
            </label>
            <input
              type="text"
              value={awayTeam}
              onChange={(e) => setAwayTeam(e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">
              Kampdato
            </label>
            <input
              type="text"
              value={matchDate}
              onChange={(e) => setMatchDate(e.target.value)}
              placeholder="YYYY-MM-DD"
              className={inputClass}
            />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">Arena</label>
            <input
              type="text"
              value={venue}
              onChange={(e) => setVenue(e.target.value)}
              className={inputClass}
            />
          </div>
        </div>

        {error && <p className="text-red-400 text-sm">{error}</p>}

        <div className="flex gap-4">
          <button
            type="submit"
            disabled={loading}
            className="bg-emerald-600 hover:bg-emerald-700 text-white font-medium px-8 py-2.5 rounded-lg transition-colors disabled:opacity-50"
          >
            {loading ? "Laster opp..." : "Last opp"}
          </button>
          <button
            type="button"
            onClick={() => router.push("/admin")}
            className="text-gray-400 hover:text-white px-6 py-2.5"
          >
            Avbryt
          </button>
        </div>
      </form>
    </div>
  );
}
