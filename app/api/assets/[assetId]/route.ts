import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { studioService } from "@/services/domain/studio-service";

export async function PATCH(request: Request, context: { params: Promise<{ assetId: string }> }) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { assetId } = await context.params;
  const body = (await request.json()) as Record<string, unknown>;
  const asset = await studioService.updateAsset(assetId, body);
  return NextResponse.json({ asset });
}
