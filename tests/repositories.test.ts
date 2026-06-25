import { beforeEach, describe, expect, it } from "vitest";
import { mockIds, resetMockStore } from "@/services/data/mock-store";
import { AssetRepository, ProjectRepository } from "@/services/data/repositories";

describe("Repositories", () => {
  beforeEach(() => {
    resetMockStore();
  });

  it("filters and sorts assets", async () => {
    const assetRepository = new AssetRepository();
    const assets = await assetRepository.listByOwner(mockIds.defaultUserId, {
      search: "Neon",
      sort: "name",
    });

    expect(assets.length).toBeGreaterThan(0);
    expect(assets[0]?.name).toContain("Neon");
  });

  it("duplicates projects", async () => {
    const projectRepository = new ProjectRepository();
    const duplicated = await projectRepository.duplicate(mockIds.defaultProjectId);

    expect(duplicated?.name).toContain("Copy");
  });
});
