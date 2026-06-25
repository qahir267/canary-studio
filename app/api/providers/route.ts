import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { studioService } from "@/services/domain/studio-service";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  return NextResponse.json({ providers: await studioService.listProviders(session.user.id) });
}

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = (await request.json()) as { providerId: string; label: string; rawKey: string };
  const apiKey = await studioService.saveProviderKey({ ...body, userId: session.user.id });
  return NextResponse.json({ apiKey });
}
