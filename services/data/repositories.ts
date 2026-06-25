import { randomUUID } from "node:crypto";
import { and, asc, desc, eq } from "drizzle-orm";
import { createDbClient } from "@/db/index";
import type {
  ApiKeyRecord,
  AssetRecord,
  GenerationRecord,
  NewApiKeyRecord,
  NewAssetRecord,
  NewGenerationRecord,
  NewProjectChatRecord,
  NewProjectExportRecord,
  NewProjectRecord,
  NewProjectVersionRecord,
  NewProviderRecord,
  NewSettingsRecord,
  NewUserRecord,
  NewWorkflowRecord,
  ProjectChatRecord,
  ProjectExportRecord,
  ProjectRecord,
  ProjectVersionRecord,
  ProviderRecord,
  SettingsRecord,
  UserRecord,
  WorkflowRecord,
} from "@/db/models";
import {
  apiKeysTable,
  assetsTable,
  generationsTable,
  projectChatsTable,
  projectExportsTable,
  projectVersionsTable,
  projectsTable,
  providersTable,
  settingsTable,
  usersTable,
  workflowsTable,
} from "@/db/schema";
import { env } from "@/lib/env";
import { encryptSecret } from "@/lib/secrets";
import { getMockStore } from "@/services/data/mock-store";
import { platformRuntime } from "@/services/platform/runtime";

const now = () => new Date();

declare global {
  // eslint-disable-next-line no-var
  var __canaryDbClient: ReturnType<typeof createDbClient> | undefined;
}

function getDb() {
  if (!env.DATABASE_URL) {
    return null;
  }

  if (!globalThis.__canaryDbClient) {
    globalThis.__canaryDbClient = createDbClient(env.DATABASE_URL);
  }

  return globalThis.__canaryDbClient;
}

function createProviderCatalog(): NewProviderRecord[] {
  return platformRuntime.pluginRegistry.listProviders().map((provider) => ({
    id: provider.id,
    name: provider.name,
    kind: "provider",
    version: provider.version,
    status: provider.status,
    capabilities: provider.capabilities,
    supportedModels: [`${provider.name} Core`, `${provider.name} Studio`, `${provider.name} Enterprise`],
    pricing: {
      base: "$0.02 / unit",
      enterprise: "Custom",
    },
    rateLimits: {
      requestsPerMinute: 120,
      burst: 20,
    },
    healthStatus: "healthy",
    createdAt: now(),
    updatedAt: now(),
  }));
}

export type AssetQuery = {
  search?: string;
  type?: AssetRecord["type"] | "all";
  folder?: string | "all";
  sort?: "newest" | "oldest" | "name";
  favoritesOnly?: boolean;
  includeArchived?: boolean;
};

function filterAssets(assets: AssetRecord[], query: AssetQuery) {
  const {
    search = "",
    type = "all",
    folder = "all",
    sort = "newest",
    favoritesOnly = false,
    includeArchived = false,
  } = query;

  const normalizedSearch = search.trim().toLowerCase();

  return [...assets]
    .filter((asset) => !asset.isDeleted)
    .filter((asset) => (includeArchived ? true : !asset.isArchived))
    .filter((asset) => (type === "all" ? true : asset.type === type))
    .filter((asset) => (folder === "all" ? true : asset.folder === folder))
    .filter((asset) => (favoritesOnly ? asset.isFavorite : true))
    .filter((asset) => {
      if (!normalizedSearch) {
        return true;
      }

      const tags = Array.isArray(asset.tags) ? asset.tags.map(String).join(" ") : "";
      return `${asset.name} ${asset.prompt} ${tags}`
        .toLowerCase()
        .includes(normalizedSearch);
    })
    .sort((left, right) => {
      if (sort === "name") {
        return left.name.localeCompare(right.name);
      }

      if (sort === "oldest") {
        return left.createdAt.getTime() - right.createdAt.getTime();
      }

      return right.createdAt.getTime() - left.createdAt.getTime();
    });
}

export class UserRepository {
  async findByEmail(email: string) {
    const db = getDb();
    if (!db) {
      return getMockStore().users.find((user) => user.email.toLowerCase() === email.toLowerCase()) ?? null;
    }

    const [user] = await db.select().from(usersTable).where(eq(usersTable.email, email)).limit(1);
    return user ?? null;
  }

  async findById(id: string) {
    const db = getDb();
    if (!db) {
      return getMockStore().users.find((user) => user.id === id) ?? null;
    }

    const [user] = await db.select().from(usersTable).where(eq(usersTable.id, id)).limit(1);
    return user ?? null;
  }

  async create(input: Omit<NewUserRecord, "id" | "createdAt" | "updatedAt">) {
    const db = getDb();
    if (!db) {
      const record: UserRecord = {
        id: randomUUID(),
        email: input.email,
        passwordHash: input.passwordHash ?? null,
        name: input.name,
        avatarUrl: input.avatarUrl ?? null,
        role: input.role ?? "member",
        isGuest: input.isGuest ?? false,
        createdAt: now(),
        updatedAt: now(),
      };
      getMockStore().users.push(record);
      return record;
    }

    const [record] = await db
      .insert(usersTable)
      .values({
        ...input,
        id: randomUUID(),
        createdAt: now(),
        updatedAt: now(),
      })
      .returning();

    return record;
  }
}

export class ProjectRepository {
  async listByOwner(ownerId: string) {
    const db = getDb();
    if (!db) {
      return getMockStore().projects.filter((project) => project.ownerId === ownerId && project.status !== "archived");
    }

    return db
      .select()
      .from(projectsTable)
      .where(eq(projectsTable.ownerId, ownerId))
      .orderBy(desc(projectsTable.updatedAt));
  }

  async findById(projectId: string) {
    const db = getDb();
    if (!db) {
      return getMockStore().projects.find((project) => project.id === projectId) ?? null;
    }

    const [project] = await db.select().from(projectsTable).where(eq(projectsTable.id, projectId)).limit(1);
    return project ?? null;
  }

  async create(input: Omit<NewProjectRecord, "id" | "createdAt" | "updatedAt">) {
    const db = getDb();
    if (!db) {
      const record: ProjectRecord = {
        id: randomUUID(),
        ownerId: input.ownerId,
        name: input.name,
        description: input.description ?? null,
        status: input.status ?? "active",
        notes: input.notes ?? "",
        lastPrompt: input.lastPrompt ?? null,
        folder: input.folder ?? "Inbox",
        createdAt: now(),
        updatedAt: now(),
      };
      getMockStore().projects.unshift(record);
      return record;
    }

    const [record] = await db
      .insert(projectsTable)
      .values({
        ...input,
        id: randomUUID(),
        createdAt: now(),
        updatedAt: now(),
      })
      .returning();

    return record;
  }

  async update(projectId: string, patch: Partial<ProjectRecord>) {
    const db = getDb();
    if (!db) {
      const project = getMockStore().projects.find((item) => item.id === projectId) ?? null;
      if (!project) {
        return null;
      }

      Object.assign(project, patch, { updatedAt: now() });
      return project;
    }

    const [record] = await db
      .update(projectsTable)
      .set({ ...patch, updatedAt: now() })
      .where(eq(projectsTable.id, projectId))
      .returning();

    return record ?? null;
  }

  async duplicate(projectId: string) {
    const project = await this.findById(projectId);
    if (!project) {
      return null;
    }

    return this.create({
      ownerId: project.ownerId,
      name: `${project.name} Copy`,
      description: project.description,
      status: "active",
      notes: project.notes,
      lastPrompt: project.lastPrompt,
      folder: project.folder,
    });
  }
}

export class WorkflowRepository {
  async listByProject(projectId: string) {
    const db = getDb();
    if (!db) {
      return getMockStore().workflows.filter((workflow) => workflow.projectId === projectId);
    }

    return db
      .select()
      .from(workflowsTable)
      .where(eq(workflowsTable.projectId, projectId))
      .orderBy(desc(workflowsTable.updatedAt));
  }

  async listFavorites(ownerId: string) {
    const db = getDb();
    if (!db) {
      return getMockStore().workflows.filter((workflow) => workflow.ownerId === ownerId && workflow.isFavorite);
    }

    return db
      .select()
      .from(workflowsTable)
      .where(and(eq(workflowsTable.ownerId, ownerId), eq(workflowsTable.isFavorite, true)))
      .orderBy(desc(workflowsTable.updatedAt));
  }

  async create(input: Omit<NewWorkflowRecord, "id" | "createdAt" | "updatedAt">) {
    const db = getDb();
    if (!db) {
      const record: WorkflowRecord = {
        id: randomUUID(),
        projectId: input.projectId ?? null,
        ownerId: input.ownerId,
        name: input.name,
        graph: input.graph,
        isFavorite: input.isFavorite ?? false,
        createdAt: now(),
        updatedAt: now(),
      };
      getMockStore().workflows.unshift(record);
      return record;
    }

    const [record] = await db
      .insert(workflowsTable)
      .values({
        ...input,
        id: randomUUID(),
        createdAt: now(),
        updatedAt: now(),
      })
      .returning();

    return record;
  }
}

export class AssetRepository {
  async listByOwner(ownerId: string, query: AssetQuery = {}) {
    const db = getDb();
    if (!db) {
      return filterAssets(getMockStore().assets.filter((asset) => asset.ownerId === ownerId), query);
    }

    const assets = await db.select().from(assetsTable).where(eq(assetsTable.ownerId, ownerId));
    return filterAssets(assets, query);
  }

  async listByProject(projectId: string) {
    const db = getDb();
    if (!db) {
      return getMockStore().assets.filter((asset) => asset.projectId === projectId && !asset.isDeleted);
    }

    return db
      .select()
      .from(assetsTable)
      .where(eq(assetsTable.projectId, projectId))
      .orderBy(desc(assetsTable.createdAt));
  }

  async create(input: Omit<NewAssetRecord, "id" | "createdAt" | "updatedAt">) {
    const db = getDb();
    if (!db) {
      const record: AssetRecord = {
        id: randomUUID(),
        projectId: input.projectId,
        generationId: input.generationId ?? null,
        ownerId: input.ownerId,
        type: input.type,
        name: input.name,
        thumbnailUrl: input.thumbnailUrl,
        previewUrl: input.previewUrl,
        metadata: input.metadata ?? {},
        prompt: input.prompt,
        providerId: input.providerId,
        generationSettings: input.generationSettings ?? {},
        tags: input.tags ?? [],
        folder: input.folder ?? "Inbox",
        isFavorite: input.isFavorite ?? false,
        isArchived: input.isArchived ?? false,
        isDeleted: input.isDeleted ?? false,
        createdAt: now(),
        updatedAt: now(),
      };
      getMockStore().assets.unshift(record);
      return record;
    }

    const [record] = await db
      .insert(assetsTable)
      .values({
        ...input,
        id: randomUUID(),
        createdAt: now(),
        updatedAt: now(),
      })
      .returning();

    return record;
  }

  async update(assetId: string, patch: Partial<AssetRecord>) {
    const db = getDb();
    if (!db) {
      const asset = getMockStore().assets.find((item) => item.id === assetId) ?? null;
      if (!asset) {
        return null;
      }

      Object.assign(asset, patch, { updatedAt: now() });
      return asset;
    }

    const [record] = await db
      .update(assetsTable)
      .set({ ...patch, updatedAt: now() })
      .where(eq(assetsTable.id, assetId))
      .returning();

    return record ?? null;
  }
}

export class GenerationRepository {
  async listByProject(projectId: string) {
    const db = getDb();
    if (!db) {
      return getMockStore().generations.filter((generation) => generation.projectId === projectId);
    }

    return db
      .select()
      .from(generationsTable)
      .where(eq(generationsTable.projectId, projectId))
      .orderBy(desc(generationsTable.createdAt));
  }

  async listAllByOwner(ownerId: string) {
    const db = getDb();
    if (!db) {
      const projectIds = new Set(
        getMockStore()
          .projects.filter((project) => project.ownerId === ownerId)
          .map((project) => project.id),
      );
      return getMockStore()
        .generations.filter((generation) => projectIds.has(generation.projectId))
        .sort((left, right) => right.createdAt.getTime() - left.createdAt.getTime());
    }

    const projects = await db.select({ id: projectsTable.id }).from(projectsTable).where(eq(projectsTable.ownerId, ownerId));
    const projectIds = projects.map((project) => project.id);
    if (projectIds.length === 0) {
      return [];
    }

    const generations = await db.select().from(generationsTable).orderBy(desc(generationsTable.createdAt));
    return generations.filter((generation) => projectIds.includes(generation.projectId));
  }

  async findById(id: string) {
    const db = getDb();
    if (!db) {
      return getMockStore().generations.find((generation) => generation.id === id) ?? null;
    }

    const [record] = await db.select().from(generationsTable).where(eq(generationsTable.id, id)).limit(1);
    return record ?? null;
  }

  async create(input: Omit<NewGenerationRecord, "id" | "createdAt" | "updatedAt">) {
    const db = getDb();
    if (!db) {
      const record: GenerationRecord = {
        id: randomUUID(),
        projectId: input.projectId,
        assetId: input.assetId ?? null,
        workflowId: input.workflowId ?? null,
        providerId: input.providerId,
        prompt: input.prompt,
        settings: input.settings ?? {},
        status: input.status ?? "queued",
        progress: input.progress ?? 0,
        logs: input.logs ?? [],
        createdAt: now(),
        updatedAt: now(),
      };
      getMockStore().generations.unshift(record);
      return record;
    }

    const [record] = await db
      .insert(generationsTable)
      .values({
        ...input,
        id: randomUUID(),
        createdAt: now(),
        updatedAt: now(),
      })
      .returning();

    return record;
  }

  async update(id: string, patch: Partial<GenerationRecord>) {
    const db = getDb();
    if (!db) {
      const generation = getMockStore().generations.find((item) => item.id === id) ?? null;
      if (!generation) {
        return null;
      }

      Object.assign(generation, patch, { updatedAt: now() });
      return generation;
    }

    const [record] = await db
      .update(generationsTable)
      .set({ ...patch, updatedAt: now() })
      .where(eq(generationsTable.id, id))
      .returning();

    return record ?? null;
  }
}

export class ProviderRepository {
  async ensureCatalog() {
    const catalog = createProviderCatalog();
    const db = getDb();

    if (!db) {
      const store = getMockStore();
      const current = new Map(store.providers.map((provider) => [provider.id, provider]));
      for (const provider of catalog) {
        current.set(provider.id, {
          ...(current.get(provider.id) ?? {}),
          ...provider,
        } as ProviderRecord);
      }
      store.providers = [...current.values()];
      return store.providers;
    }

    for (const provider of catalog) {
      const existing = await this.findById(provider.id);
      if (!existing) {
        await db.insert(providersTable).values(provider);
        continue;
      }

      await db
        .update(providersTable)
        .set({
          name: provider.name,
          version: provider.version,
          status: provider.status,
          capabilities: provider.capabilities,
          supportedModels: provider.supportedModels,
          pricing: provider.pricing,
          rateLimits: provider.rateLimits,
          healthStatus: provider.healthStatus,
          updatedAt: now(),
        })
        .where(eq(providersTable.id, provider.id));
    }

    return this.list();
  }

  async list() {
    const db = getDb();
    if (!db) {
      return getMockStore().providers;
    }

    return db.select().from(providersTable).orderBy(asc(providersTable.name));
  }

  async findById(providerId: string) {
    const db = getDb();
    if (!db) {
      return getMockStore().providers.find((provider) => provider.id === providerId) ?? null;
    }

    const [record] = await db.select().from(providersTable).where(eq(providersTable.id, providerId)).limit(1);
    return record ?? null;
  }
}

export class SettingsRepository {
  async findByUserId(userId: string) {
    const db = getDb();
    if (!db) {
      return getMockStore().settings.find((setting) => setting.userId === userId) ?? null;
    }

    const [record] = await db.select().from(settingsTable).where(eq(settingsTable.userId, userId)).limit(1);
    return record ?? null;
  }

  async upsertByUserId(userId: string, patch: Partial<SettingsRecord>) {
    const db = getDb();

    if (!db) {
      const store = getMockStore();
      const existing = store.settings.find((setting) => setting.userId === userId) ?? null;
      if (!existing) {
        const record: SettingsRecord = {
          id: randomUUID(),
          userId,
          theme: "dark",
          autosaveIntervalSeconds: 10,
          defaultProjectId: null,
          preferences: {},
          updatedAt: now(),
          ...patch,
        };
        store.settings.push(record);
        return record;
      }

      Object.assign(existing, patch, { updatedAt: now() });
      return existing;
    }

    const existing = await this.findByUserId(userId);
    if (!existing) {
      const [record] = await db
        .insert(settingsTable)
        .values({
          id: randomUUID(),
          userId,
          theme: "dark",
          autosaveIntervalSeconds: 10,
          defaultProjectId: null,
          preferences: {},
          updatedAt: now(),
          ...(patch as Partial<NewSettingsRecord>),
        })
        .returning();

      return record;
    }

    const [record] = await db
      .update(settingsTable)
      .set({ ...patch, updatedAt: now() })
      .where(eq(settingsTable.userId, userId))
      .returning();

    return record;
  }
}

export class ApiKeyRepository {
  async listByUserId(userId: string) {
    const db = getDb();
    if (!db) {
      return getMockStore().apiKeys.filter((item) => item.userId === userId);
    }

    return db
      .select()
      .from(apiKeysTable)
      .where(eq(apiKeysTable.userId, userId))
      .orderBy(desc(apiKeysTable.updatedAt));
  }

  async upsert(userId: string, providerId: string, label: string, rawKey: string) {
    const maskedKey = `${rawKey.slice(0, 4)}****${rawKey.slice(-4)}`;
    const encryptedKey = encryptSecret(rawKey);
    const db = getDb();

    if (!db) {
      const store = getMockStore();
      const existing = store.apiKeys.find((item) => item.userId === userId && item.providerId === providerId) ?? null;
      if (!existing) {
        const record: ApiKeyRecord = {
          id: randomUUID(),
          userId,
          providerId,
          label,
          maskedKey,
          encryptedKey,
          lastValidatedAt: now(),
          createdAt: now(),
          updatedAt: now(),
        };
        store.apiKeys.unshift(record);
        return record;
      }

      Object.assign(existing, {
        label,
        maskedKey,
        encryptedKey,
        lastValidatedAt: now(),
        updatedAt: now(),
      });
      return existing;
    }

    const existing = await db
      .select()
      .from(apiKeysTable)
      .where(and(eq(apiKeysTable.userId, userId), eq(apiKeysTable.providerId, providerId)))
      .limit(1);

    if (existing[0]) {
      const [record] = await db
        .update(apiKeysTable)
        .set({
          label,
          maskedKey,
          encryptedKey,
          lastValidatedAt: now(),
          updatedAt: now(),
        })
        .where(eq(apiKeysTable.id, existing[0].id))
        .returning();

      return record;
    }

    const [record] = await db
      .insert(apiKeysTable)
      .values({
        id: randomUUID(),
        userId,
        providerId,
        label,
        maskedKey,
        encryptedKey,
        lastValidatedAt: now(),
        createdAt: now(),
        updatedAt: now(),
      })
      .returning();

    return record;
  }
}

export class ProjectVersionRepository {
  async listByProject(projectId: string) {
    const db = getDb();
    if (!db) {
      return getMockStore()
        .projectVersions.filter((version) => version.projectId === projectId)
        .sort((left, right) => right.createdAt.getTime() - left.createdAt.getTime());
    }

    return db
      .select()
      .from(projectVersionsTable)
      .where(eq(projectVersionsTable.projectId, projectId))
      .orderBy(desc(projectVersionsTable.createdAt));
  }

  async create(input: Omit<NewProjectVersionRecord, "id" | "createdAt">) {
    const db = getDb();
    if (!db) {
      const record: ProjectVersionRecord = {
        ...input,
        id: randomUUID(),
        createdAt: now(),
      };
      getMockStore().projectVersions.unshift(record);
      return record;
    }

    const [record] = await db
      .insert(projectVersionsTable)
      .values({
        ...input,
        id: randomUUID(),
        createdAt: now(),
      })
      .returning();

    return record;
  }
}

export class ProjectChatRepository {
  async listByProject(projectId: string) {
    const db = getDb();
    if (!db) {
      return getMockStore()
        .projectChats.filter((chat) => chat.projectId === projectId)
        .sort((left, right) => left.createdAt.getTime() - right.createdAt.getTime());
    }

    return db
      .select()
      .from(projectChatsTable)
      .where(eq(projectChatsTable.projectId, projectId))
      .orderBy(asc(projectChatsTable.createdAt));
  }

  async create(input: Omit<NewProjectChatRecord, "id" | "createdAt">) {
    const db = getDb();
    if (!db) {
      const record: ProjectChatRecord = {
        ...input,
        id: randomUUID(),
        createdAt: now(),
      };
      getMockStore().projectChats.push(record);
      return record;
    }

    const [record] = await db
      .insert(projectChatsTable)
      .values({
        ...input,
        id: randomUUID(),
        createdAt: now(),
      })
      .returning();

    return record;
  }
}

export class ProjectExportRepository {
  async listByProject(projectId: string) {
    const db = getDb();
    if (!db) {
      return getMockStore()
        .projectExports.filter((item) => item.projectId === projectId)
        .sort((left, right) => right.createdAt.getTime() - left.createdAt.getTime());
    }

    return db
      .select()
      .from(projectExportsTable)
      .where(eq(projectExportsTable.projectId, projectId))
      .orderBy(desc(projectExportsTable.createdAt));
  }

  async create(input: Omit<NewProjectExportRecord, "id" | "createdAt">) {
    const db = getDb();
    if (!db) {
      const record: ProjectExportRecord = {
        id: randomUUID(),
        projectId: input.projectId,
        assetIds: input.assetIds ?? [],
        destination: input.destination,
        createdAt: now(),
      };
      getMockStore().projectExports.unshift(record);
      return record;
    }

    const [record] = await db
      .insert(projectExportsTable)
      .values({
        ...input,
        id: randomUUID(),
        createdAt: now(),
      })
      .returning();

    return record;
  }
}
