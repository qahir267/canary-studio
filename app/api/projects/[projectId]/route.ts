import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { studioService } from "@/services/domain/studio-service";

export async function GET(_request: Request, context: { params: Promise<{ projectId: string }> }) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { projectId } = await context.params;
  const workspace = await studioService.getProjectWorkspace(projectId);
  return NextResponse.json(workspace);
}

export async function PATCH(request: Request, context: { params: Promise<{ projectId: string }> }) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { projectId } = await context.params;
  const body = (await request.json()) as { action: "archive" | "duplicate" | "autosave"; notes?: string };

  if (body.action === "archive") {
    return NextResponse.json({ project: await studioService.archiveProject(projectId) });
  }

  if (body.action === "duplicate") {
    return NextResponse.json({ project: await studioService.duplicateProject(projectId) });
  }

  if (body.action === "autosave") {
    return NextResponse.json({
      project: await studioService.autosaveProjectNotes(projectId, body.notes ?? ""),
    });
  }

  return NextResponse.json({ error: "Unknown project action" }, { status: 400 });
}
