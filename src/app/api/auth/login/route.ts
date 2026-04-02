import { prisma } from "@/lib/db";
import { verifyPassword, createToken } from "@/lib/auth";
import { NextRequest } from "next/server";

export async function POST(request: NextRequest) {
  const { email, password } = await request.json();

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    return Response.json({ error: "Ugyldig e-post eller passord" }, { status: 401 });
  }

  const valid = await verifyPassword(password, user.passwordHash);
  if (!valid) {
    return Response.json({ error: "Ugyldig e-post eller passord" }, { status: 401 });
  }

  const token = createToken(user.id, user.role);

  const response = Response.json({
    user: { id: user.id, email: user.email, name: user.name, role: user.role },
  });

  response.headers.set(
    "Set-Cookie",
    `auth-token=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${7 * 24 * 60 * 60}`
  );

  return response;
}
