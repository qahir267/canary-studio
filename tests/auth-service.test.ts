import { beforeEach, describe, expect, it } from "vitest";
import { resetMockStore } from "@/services/data/mock-store";
import { authService } from "@/services/domain/auth-service";
import { ProjectRepository, SettingsRepository } from "@/services/data/repositories";

describe("authService", () => {
  beforeEach(() => {
    resetMockStore();
  });

  it("registers a user and provisions a workspace", async () => {
    const user = await authService.registerUser({
      name: "Taylor Canary",
      email: "taylor@example.com",
      password: "supersecure123",
    });

    const projectRepository = new ProjectRepository();
    const settingsRepository = new SettingsRepository();
    const projects = await projectRepository.listByOwner(user.id);
    const settings = await settingsRepository.findByUserId(user.id);

    expect(user.email).toBe("taylor@example.com");
    expect(projects).toHaveLength(1);
    expect(projects[0]?.name).toContain("Taylor");
    expect(settings?.defaultProjectId).toBe(projects[0]?.id);
  });

  it("creates a guest user with an isolated workspace", async () => {
    const guest = await authService.createGuestUser();
    const projectRepository = new ProjectRepository();
    const projects = await projectRepository.listByOwner(guest.id);

    expect(guest.isGuest).toBe(true);
    expect(projects).toHaveLength(1);
  });
});
