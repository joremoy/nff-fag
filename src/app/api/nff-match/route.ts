import { NextRequest } from "next/server";

// Fetches match data from NFF's publicly available API
// The user pastes a "kampnummer" (match ID) and we return match details
export async function GET(request: NextRequest) {
  const matchId = request.nextUrl.searchParams.get("matchId");
  if (!matchId) {
    return Response.json({ error: "Mangler kampnummer" }, { status: 400 });
  }

  try {
    // NFF/Fotball.no public API endpoint for match data
    const res = await fetch(
      `https://www.fotball.no/api/MatchFacts?matchId=${encodeURIComponent(matchId)}`,
      { next: { revalidate: 3600 } }
    );

    if (!res.ok) {
      return Response.json(
        { error: "Kunne ikke hente kampdata fra NFF" },
        { status: 502 }
      );
    }

    const data = await res.json();

    // Extract the relevant fields
    const matchInfo = {
      matchId,
      homeTeam: data.HomeTeamName || data.homeTeam?.name || "",
      awayTeam: data.AwayTeamName || data.awayTeam?.name || "",
      matchDate: data.MatchDate || data.matchDate || "",
      venue: data.StadiumName || data.stadium?.name || "",
      league: data.TournamentName || data.tournament?.name || "",
      round: data.Round || data.round || null,
    };

    return Response.json({ match: matchInfo });
  } catch {
    return Response.json(
      { error: "Feil ved henting av kampdata" },
      { status: 500 }
    );
  }
}
