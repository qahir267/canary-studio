import type { AssetRecord, ProjectRecord } from "@/db/models";
import { mockIds } from "@/services/data/mock-store";
import {
  ApiKeyRepository,
  AssetRepository,
  GenerationRepository,
  ProjectChatRepository,
  ProjectExportRepository,
  ProjectRepository,
  ProjectVersionRepository,
  ProviderRepository,
  SettingsRepository,
  WorkflowRepository,
} from "@/services/data/repositories";
import { platformRuntime } from "@/services/platform/runtime";

const projectRepository = new ProjectRepository();
const assetRepository = new AssetRepository();
const generationRepository = new GenerationRepository();
const providerRepository = new ProviderRepository();
const workflowRepository = new WorkflowRepository();
const settingsRepository = new SettingsRepository();
const apiKeyRepository = new ApiKeyRepository();
const projectVersionRepository = new ProjectVersionRepository();
const projectChatRepository = new ProjectChatRepository();
const projectExportRepository = new ProjectExportRepository();

function createMockPreview(seed: string) {
  return `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1280' height='720'><defs><linearGradient id='g' x1='0' x2='1'><stop stop-color='%23c8ff3d'/><stop offset='1' stop-color='%23ff2faf'/></linearGradient></defs><rect width='100%' height='100%' fill='%23090b10'/><rect x='90' y='90' rx='54' width='1100' height='540' fill='url(%23g)' opacity='0.86'/><text x='120' y='160' fill='white' font-size='38' font-family='Arial'>${encodeURIComponent(
    seed,
  )}</text></svg>`;
}

export class StudioService {
  getDefaultUserId() {
    return mockIds.defaultUserId;
  }

  async listProjects(userId = mockIds.defaultUserId) {
    return projectRepository.listByOwner(userId);
  }

  async getProjectWorkspace(projectId: string) {
    const project = await projectRepository.findById(projectId);
    if (!project) {
      return null;
    }

    const [workflows, assets, versions, chats, exports] = await Promise.all([
      workflowRepository.listByProject(projectId),
      assetRepository.listByProject(projectId),
      projectVersionRepository.listByProject(projectId),
      projectChatRepository.listByProject(projectId),
      projectExportRepository.listByProject(projectId),
    ]);

    return { project, workflows, assets, versions, chats, exports };
  }

  async createProject(input: { ownerId?: string; name: string; description?: string; folder?: string }) {
    const project = await projectRepository.create({
      ownerId: input.ownerId ?? mockIds.defaultUserId,
      name: input.name,
      description: input.description ?? null,
      status: "active",
      notes: "",
      lastPrompt: null,
      folder: input.folder ?? "Inbox",
    });

    await projectVersionRepository.create({
      projectId: project.id,
      versionLabel: "v1.0",
      snapshot: {
        name: project.name,
        description: project.description,
      },
    });

    return project;
  }

  async duplicateProject(projectId: string) {
    const duplicate = await projectRepository.duplicate(projectId);
    if (!duplicate) {
      throw new Error("Project not found.");
    }
    return duplicate;
  }

  async archiveProject(projectId: string) {
    const updated = await projectRepository.update(projectId, { status: "archived" });
    if (!updated) {
      throw new Error("Project not found.");
    }
    return updated;
  }

  async autosaveProjectNotes(projectId: string, notes: string) {
    const updated = await projectRepository.update(projectId, { notes });
    if (!updated) {
      throw new Error("Project not found.");
    }

    await projectVersionRepository.create({
      projectId,
      versionLabel: `autosave-${new Date().toISOString()}`,
      snapshot: {
        notes,
      },
    });

    return updated;
  }

  async listAssets(query: Parameters<AssetRepository["listByOwner"]>[1], userId = mockIds.defaultUserId) {
    return assetRepository.listByOwner(userId, query);
  }

  async updateAsset(assetId: string, patch: Partial<AssetRecord>) {
    const updated = await assetRepository.update(assetId, patch);
    if (!updated) {
      throw new Error("Asset not found.");
    }
    return updated;
  }

  async listProviders(userId = mockIds.defaultUserId) {
    await providerRepository.ensureCatalog();
    const [providers, keys] = await Promise.all([
      providerRepository.list(),
      apiKeyRepository.listByUserId(userId),
    ]);

    return providers.map((provider) => ({
      ...provider,
      apiKey: keys.find((key) => key.providerId === provider.id) ?? null,
    }));
  }

  async saveProviderKey(input: { userId?: string; providerId: string; label: string; rawKey: string }) {
    return apiKeyRepository.upsert(
      input.userId ?? mockIds.defaultUserId,
      input.providerId,
      input.label,
      input.rawKey,
    );
  }

  async getSettings(userId = mockIds.defaultUserId) {
    return settingsRepository.findByUserId(userId);
  }

  async updateSettings(
    patch: { theme?: string; autosaveIntervalSeconds?: number },
    userId = mockIds.defaultUserId,
  ) {
    return settingsRepository.upsertByUserId(userId, patch);
  }

  async listGenerations(userId = mockIds.defaultUserId) {
    return generationRepository.listAllByOwner(userId);
  }

  async listFavoriteWorkflows(userId = mockIds.defaultUserId) {
    return workflowRepository.listFavorites(userId);
  }

  async startGeneration(input: {
    userId?: string;
    prompt: string;
    projectId: string;
    providerId: string;
    workflowId?: string | null;
    settings: Record<string, unknown>;
  }) {
    const project = await projectRepository.findById(input.projectId);
    if (!project) {
      throw new Error("Project not found.");
    }

    const generation = await generationRepository.create({
      projectId: project.id,
      assetId: null,
      workflowId: input.workflowId ?? null,
      providerId: input.providerId,
      prompt: input.prompt,
      settings: input.settings,
      status: "queued",
      progress: 0,
      logs: ["Generation queued"],
    });

    void this.runGeneration(generation.id);

    return generation;
  }

  async cancelGeneration(generationId: string, _userId = mockIds.defaultUserId) {
    const generation = await generationRepository.update(generationId, {
      status: "cancelled",
      logs: ["Generation cancelled by user"],
    });

    if (!generation) {
      throw new Error("Generation not found.");
    }

    return generation;
  }

  async retryGeneration(generationId: string, _userId = mockIds.defaultUserId) {
    const generation = await generationRepository.findById(generationId);
    if (!generation) {
      throw new Error("Generation not found.");
    }

    await generationRepository.update(generation.id, {
      status: "retry",
      progress: 0,
      logs: ["Generation retry queued"],
    });

    void this.runGeneration(generation.id);
    return generationRepository.findById(generation.id);
  }

  private async runGeneration(generationId: string) {
    const generation = await generationRepository.findById(generationId);
    if (!generation || generation.status === "cancelled") {
      return;
    }

    await generationRepository.update(generation.id, {
      status: "running",
      progress: 10,
      logs: ["Execution engine accepted job", "Provider resolution started"],
    });

    await platformRuntime.executionEngine.invoke(
      {
        taskType: "image",
        prompt: generation.prompt,
        options: generation.settings as Record<string, unknown>,
        context: {
          projectId: generation.projectId,
          workflowId: generation.workflowId,
        },
      },
      generation.providerId,
    );

    await generationRepository.update(generation.id, {
      status: "running",
      progress: 74,
      logs: ["Provider execution completed", "Asset ingestion started"],
    });

    const latestState = await generationRepository.findById(generation.id);
    if (!latestState || latestState.status === "cancelled") {
      return;
    }

    const project = await projectRepository.findById(generation.projectId);
    if (!project) {
      throw new Error("Project not found.");
    }

    const createdAsset = await assetRepository.create({
      projectId: generation.projectId,
      generationId: generation.id,
      ownerId: project.ownerId,
      type: "image",
      name: `Generated ${new Date().toLocaleTimeString()}`,
      thumbnailUrl: createMockPreview("Thumbnail"),
      previewUrl: createMockPreview(generation.prompt.slice(0, 40)),
      metadata: {
        width: 1280,
        height: 720,
      },
      prompt: generation.prompt,
      providerId: generation.providerId,
      generationSettings: generation.settings,
      tags: ["generated", "pipeline"],
      folder: "Inbox",
      isFavorite: false,
      isArchived: false,
      isDeleted: false,
    });

    await generationRepository.update(generation.id, {
      assetId: createdAsset.id,
      status: "completed",
      progress: 100,
      logs: ["Asset library persisted output", "Generation completed"],
    });

    await projectRepository.update(generation.projectId, {
      lastPrompt: generation.prompt,
      updatedAt: new Date(),
    } as Partial<ProjectRecord>);

    await projectVersionRepository.create({
      projectId: generation.projectId,
      versionLabel: `generation-${new Date().toISOString()}`,
      snapshot: {
        prompt: generation.prompt,
        assetId: createdAsset.id,
      },
    });

    await projectExportRepository.create({
      projectId: generation.projectId,
      assetIds: [createdAsset.id],
      destination: "Asset Library",
    });
  }
}

export const studioService = new StudioService();
