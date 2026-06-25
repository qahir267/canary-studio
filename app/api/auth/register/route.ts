import { NextResponse } from "next/server";
import { z } from "zod";
import { authService } from "@/services/domain/auth-service";

const registerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(8),
});

export async function POST(request: Request) {
  const body = registerSchema.parse(await request.json());

  try {
    const user = await authService.registerUser(body);
    return NextResponse.json({ user: { id: user.id, email: user.email, name: user.name } });
  } catch (error) {
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Unable to create account.",
      },
      { status: 400 },
    );
  }
}
