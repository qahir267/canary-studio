import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { studioService } from "@/services/domain/studio-service";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  return NextResponse.json({ settings: await studioService.getSettings(session.user.id) });
}

export async function PATCH(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = (await request.json()) as { theme?: string; autosaveIntervalSeconds?: number };
  const settings = await studioService.updateSettings(body, session.user.id);
  return NextResponse.json({ settings });
}
