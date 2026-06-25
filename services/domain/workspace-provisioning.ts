import {
  ProjectRepository,
  ProjectVersionRepository,
  SettingsRepository,
  WorkflowRepository,
} from "@/services/data/repositories";

const projectRepository = new ProjectRepository();
const workflowRepository = new WorkflowRepository();
const settingsRepository = new SettingsRepository();
const projectVersionRepository = new ProjectVersionRepository();

export async function provisionWorkspaceForUser(userId: string, userName: string) {
  const existingProjects = await projectRepository.listByOwner(userId);
  if (existingProjects.length > 0) {
    return existingProjects[0];
  }

  const project = await projectRepository.create({
    ownerId: userId,
    name: `${userName.split(" ")[0] ?? "New"} Studio`,
    description: "Primary workspace for prompts, assets, workflows, and exports.",
    status: "active",
    notes: "Capture creative direction, delivery notes, and approval checkpoints here.",
    lastPrompt: null,
    folder: "Inbox",
  });

  await workflowRepository.create({
    ownerId: userId,
    projectId: project.id,
    name: "Default Generation Pipeline",
    graph: {
      steps: ["prompt", "workflow", "provider", "execution", "asset", "project"],
    },
    isFavorite: true,
  });

  await settingsRepository.upsertByUserId(userId, {
    defaultProjectId: project.id,
    preferences: {
      onboardingComplete: true,
      guestModeEnabled: false,
    },
  });

  await projectVersionRepository.create({
    projectId: project.id,
    versionLabel: "v1.0",
    snapshot: {
      name: project.name,
      description: project.description,
      notes: project.notes,
      folder: project.folder,
    },
  });

  return project;
}
