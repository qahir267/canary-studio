import { beforeEach, describe, expect, it } from "vitest";
import { resetMockStore, mockIds } from "@/services/data/mock-store";
import { studioService } from "@/services/domain/studio-service";

async function waitForGenerationCompletion(generationId: string) {
  for (let attempt = 0; attempt < 10; attempt += 1) {
    const generations = await studioService.listGenerations(mockIds.defaultUserId);
    const generation = generations.find((item) => item.id === generationId);

    if (generation?.status === "completed") {
      return generation;
    }

    await new Promise((resolve) => setTimeout(resolve, 200));
  }

  throw new Error("Generation did not complete in time.");
}

describe("studioService", () => {
  beforeEach(() => {
    resetMockStore();
  });

  it("creates assets through the end-to-end mock generation pipeline", async () => {
    const projects = await studioService.listProjects(mockIds.defaultUserId);
    const providers = await studioService.listProviders(mockIds.defaultUserId);
    const workflows = await studioService.listFavoriteWorkflows(mockIds.defaultUserId);

    const generation = await studioService.startGeneration({
      userId: mockIds.defaultUserId,
      prompt: "Launch frame with kinetic lime lighting",
      projectId: projects[0]!.id,
      providerId: providers[0]!.id,
      workflowId: workflows[0]!.id,
      settings: {
        style: "Cinematic",
      },
    });

    const completed = await waitForGenerationCompletion(generation.id);
    const assets = await studioService.listAssets({ sort: "newest" }, mockIds.defaultUserId);

    expect(completed.assetId).toBeTruthy();
    expect(assets[0]?.prompt).toBe("Launch frame with kinetic lime lighting");
  });

  it("filters assets by favorites", async () => {
    const assets = await studioService.listAssets({ favoritesOnly: true }, mockIds.defaultUserId);
    expect(assets.every((asset) => asset.isFavorite)).toBe(true);
  });
});
