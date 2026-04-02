import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { NextRequest } from "next/server";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const clip = await prisma.clip.findUnique({
    where: { id },
    include: { conclusion: true },
  });

  if (!clip) {
    return Response.json({ error: "Klipp ikke funnet" }, { status: 404 });
  }

  return Response.json({ clip });
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAdmin();
  } catch {
    return Response.json({ error: "Ingen tilgang" }, { status: 403 });
  }

  const { id } = await params;
  const data = await request.json();

  const clip = await prisma.clip.update({
    where: { id },
    data: {
      title: data.title,
      description: data.description,
      category: data.category,
      league: data.league,
      round: data.round,
      matchId: data.matchId,
      homeTeam: data.homeTeam,
      awayTeam: data.awayTeam,
      matchDate: data.matchDate,
      venue: data.venue,
    },
    include: { conclusion: true },
  });

  return Response.json({ clip });
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAdmin();
  } catch {
    return Response.json({ error: "Ingen tilgang" }, { status: 403 });
  }

  const { id } = await params;

  const clip = await prisma.clip.findUnique({ where: { id } });
  if (!clip) {
    return Response.json({ error: "Klipp ikke funnet" }, { status: 404 });
  }

  // Delete video file
  const fs = await import("fs/promises");
  const path = await import("path");
  const filePath = path.join(process.cwd(), "public", clip.videoPath);
  try {
    await fs.unlink(filePath);
  } catch {
    // File may already be deleted
  }

  await prisma.clip.delete({ where: { id } });

  return Response.json({ ok: true });
}
