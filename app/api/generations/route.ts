import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { studioService } from "@/services/domain/studio-service";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  return NextResponse.json({
    generations: await studioService.listGenerations(session.user.id),
    workflows: await studioService.listFavoriteWorkflows(session.user.id),
  });
}

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = (await request.json()) as {
    prompt: string;
    projectId: string;
    providerId: string;
    workflowId?: string | null;
    settings: Record<string, unknown>;
  };

  const generation = await studioService.startGeneration({ ...body, userId: session.user.id });
  return NextResponse.json({ generation });
}
