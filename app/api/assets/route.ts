import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { studioService } from "@/services/domain/studio-service";

export async function GET(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const assets = await studioService.listAssets(
    {
      search: searchParams.get("search") ?? "",
      type: (searchParams.get("type") as "all" | "image" | "video" | "audio" | "music" | "document" | null) ?? "all",
      folder: searchParams.get("folder") ?? "all",
      sort: (searchParams.get("sort") as "newest" | "oldest" | "name" | null) ?? "newest",
      favoritesOnly: searchParams.get("favorites") === "true",
      includeArchived: searchParams.get("archived") === "true",
    },
    session.user.id,
  );

  return NextResponse.json({ assets });
}
