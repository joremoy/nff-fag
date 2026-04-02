import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { NextRequest } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import path from "path";
import { v4 as uuid } from "uuid";

export async function POST(request: NextRequest) {
  let user;
  try {
    user = await requireAdmin();
  } catch {
    return Response.json({ error: "Ingen tilgang" }, { status: 403 });
  }

  const formData = await request.formData();
  const file = formData.get("video") as File | null;
  const title = formData.get("title") as string;
  const category = formData.get("category") as string;
  const league = formData.get("league") as string;
  const round = parseInt(formData.get("round") as string);
  const matchId = (formData.get("matchId") as string) || null;
  const homeTeam = (formData.get("homeTeam") as string) || null;
  const awayTeam = (formData.get("awayTeam") as string) || null;
  const matchDate = (formData.get("matchDate") as string) || null;
  const venue = (formData.get("venue") as string) || null;
  const description = (formData.get("description") as string) || "";

  if (!file || !title || !category || !league || !round) {
    return Response.json({ error: "Mangler påkrevde felt" }, { status: 400 });
  }

  const ext = path.extname(file.name) || ".mp4";
  const filename = `${uuid()}${ext}`;
  const uploadDir = path.join(process.cwd(), "public", "uploads");
  await mkdir(uploadDir, { recursive: true });
  const filePath = path.join(uploadDir, filename);

  const bytes = await file.arrayBuffer();
  await writeFile(filePath, Buffer.from(bytes));

  const clip = await prisma.clip.create({
    data: {
      title,
      description,
      videoPath: `/uploads/${filename}`,
      category,
      league,
      round,
      matchId,
      homeTeam,
      awayTeam,
      matchDate,
      venue,
      uploadedBy: user.id,
    },
  });

  return Response.json({ clip }, { status: 201 });
}
