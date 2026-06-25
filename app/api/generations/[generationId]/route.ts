import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { studioService } from "@/services/domain/studio-service";

export async function PATCH(request: Request, context: { params: Promise<{ generationId: string }> }) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { generationId } = await context.params;
  const body = (await request.json()) as { action: "retry" | "cancel" };

  if (body.action === "retry") {
    const generation = await studioService.retryGeneration(generationId, session.user.id);
    return NextResponse.json({ generation });
  }

  if (body.action === "cancel") {
    const generation = await studioService.cancelGeneration(generationId, session.user.id);
    return NextResponse.json({ generation });
  }

  return NextResponse.json({ error: "Unknown generation action" }, { status: 400 });
}
