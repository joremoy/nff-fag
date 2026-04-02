import { prisma } from "@/lib/db";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const category = searchParams.get("category");
  const league = searchParams.get("league");
  const round = searchParams.get("round");
  const sort = searchParams.get("sort") || "newest";

  const where: Record<string, unknown> = {};
  if (category) where.category = category;
  if (league) where.league = league;
  if (round) where.round = parseInt(round);

  const clips = await prisma.clip.findMany({
    where,
    include: { conclusion: true },
    orderBy: sort === "newest" ? { uploadedAt: "desc" } : { category: "asc" },
  });

  return Response.json({ clips });
}
