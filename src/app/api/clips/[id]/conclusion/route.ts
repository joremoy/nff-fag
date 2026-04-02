import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { NextRequest } from "next/server";

export async function POST(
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

  const conclusion = await prisma.conclusion.upsert({
    where: { clipId: id },
    create: {
      clipId: id,
      technicalDecision: data.technicalDecision,
      severity: data.severity,
      correctDecision: data.correctDecision,
      explanation: data.explanation || "",
    },
    update: {
      technicalDecision: data.technicalDecision,
      severity: data.severity,
      correctDecision: data.correctDecision,
      explanation: data.explanation || "",
    },
  });

  return Response.json({ conclusion });
}
