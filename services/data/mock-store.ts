import type {
  ApiKeyRecord,
  AssetRecord,
  GenerationRecord,
  ProjectChatRecord,
  ProjectExportRecord,
  ProjectRecord,
  ProjectVersionRecord,
  ProviderRecord,
  SettingsRecord,
  UserRecord,
  WorkflowRecord,
} from "@/db/models";
import { platformRuntime } from "@/services/platform/runtime";
import { hashPassword } from "@/lib/password";
import { encryptSecret } from "@/lib/secrets";
import { randomUUID } from "node:crypto";

const now = () => new Date();

const defaultUserId = "00000000-0000-0000-0000-000000000001";
const defaultProjectId = "00000000-0000-0000-0000-000000000101";
const defaultWorkflowId = "00000000-0000-0000-0000-000000000201";

function createProviderRecords(): ProviderRecord[] {
  return platformRuntime.pluginRegistry.listProviders().map((provider) => ({
    id: provider.id,
    name: provider.name,
    kind: "provider",
    version: provider.version,
    status: provider.status,
    capabilities: provider.capabilities,
    supportedModels: [`${provider.name} Core`, `${provider.name} Studio`],
    pricing: {
      base: "$0.02 / unit",
      plan: "Mock commercial pricing",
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

export type MockStore = {
  users: UserRecord[];
  projects: ProjectRecord[];
  workflows: WorkflowRecord[];
  assets: AssetRecord[];
  generations: GenerationRecord[];
  projectVersions: ProjectVersionRecord[];
  projectChats: ProjectChatRecord[];
  projectExports: ProjectExportRecord[];
  providers: ProviderRecord[];
  settings: SettingsRecord[];
  apiKeys: ApiKeyRecord[];
};

declare global {
  // eslint-disable-next-line no-var
  var __canaryMockStore: MockStore | undefined;
}

function createStore(): MockStore {
  const providers = createProviderRecords();

  return {
    users: [
      {
        id: defaultUserId,
        email: "demo@canary.studio",
        passwordHash: hashPassword("demo12345"),
        name: "Canary Demo",
        avatarUrl: null,
        role: "owner",
        isGuest: false,
        createdAt: now(),
        updatedAt: now(),
      },
    ],
    projects: [
      {
        id: defaultProjectId,
        ownerId: defaultUserId,
        name: "Launch Film",
        description: "Spring product launch creative system",
        status: "active",
        notes: "Anchor project for the first generation pipeline.",
        lastPrompt: "Luxury launch film with soft neon rain and premium materials",
        folder: "Campaign",
        createdAt: now(),
        updatedAt: now(),
      },
    ],
    workflows: [
      {
        id: defaultWorkflowId,
        ownerId: defaultUserId,
        projectId: defaultProjectId,
        name: "Prompt to Launch Asset",
        graph: {
          steps: ["prompt", "provider", "execution", "asset", "project"],
        },
        isFavorite: true,
        createdAt: now(),
        updatedAt: now(),
      },
    ],
    assets: [
      {
        id: randomUUID(),
        projectId: defaultProjectId,
        generationId: null,
        ownerId: defaultUserId,
        type: "image",
        name: "Neon Launch Still",
        thumbnailUrl:
          "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='480' height='320'><defs><linearGradient id='g' x1='0' x2='1'><stop stop-color='%23c8ff3d'/><stop offset='1' stop-color='%23ff2faf'/></linearGradient></defs><rect width='100%' height='100%' fill='%230b0d12'/><rect x='24' y='24' rx='32' width='432' height='272' fill='url(%23g)' opacity='0.85'/></svg>",
        previewUrl:
          "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1280' height='720'><defs><linearGradient id='g' x1='0' x2='1'><stop stop-color='%23c8ff3d'/><stop offset='1' stop-color='%23ff2faf'/></linearGradient></defs><rect width='100%' height='100%' fill='%23090b10'/><rect x='120' y='90' rx='48' width='1040' height='540' fill='url(%23g)' opacity='0.9'/></svg>",
        metadata: {
          width: 1280,
          height: 720,
        },
        prompt: "Luxury launch film with soft neon rain and premium materials",
        providerId: providers[0].id,
        generationSettings: {
          style: "Cinematic",
          aspectRatio: "16:9",
          quality: "Ultra",
        },
        tags: ["launch", "hero", "neon"],
        folder: "Campaign",
        isFavorite: true,
        isArchived: false,
        isDeleted: false,
        createdAt: now(),
        updatedAt: now(),
      },
    ],
    generations: [],
    projectVersions: [
      {
        id: randomUUID(),
        projectId: defaultProjectId,
        versionLabel: "v1.0",
        snapshot: {
          notes: "Anchor project for the first generation pipeline.",
          lastPrompt: "Luxury launch film with soft neon rain and premium materials",
        },
        createdAt: now(),
      },
    ],
    projectChats: [
      {
        id: randomUUID(),
        projectId: defaultProjectId,
        role: "system",
        content: "Project workspace initialized.",
        createdAt: now(),
      },
    ],
    projectExports: [
      {
        id: randomUUID(),
        projectId: defaultProjectId,
        assetIds: [],
        destination: "Internal review",
        createdAt: now(),
      },
    ],
    providers,
    settings: [
      {
        id: randomUUID(),
        userId: defaultUserId,
        theme: "dark",
        autosaveIntervalSeconds: 10,
        defaultProjectId,
        preferences: {
          guestModeEnabled: true,
        },
        updatedAt: now(),
      },
    ],
    apiKeys: providers.slice(0, 3).map((provider, index) => ({
      id: randomUUID(),
      userId: defaultUserId,
      providerId: provider.id,
      label: `${provider.name} Production`,
      maskedKey: `sk-prod-****-${index + 1}${index + 2}${index + 3}${index + 4}`,
      encryptedKey: encryptSecret(`sk-prod-demo-${provider.id}-${index}`),
      lastValidatedAt: now(),
      createdAt: now(),
      updatedAt: now(),
    })),
  };
}

export function getMockStore() {
  if (!globalThis.__canaryMockStore) {
    globalThis.__canaryMockStore = createStore();
  }

  return globalThis.__canaryMockStore;
}

export function resetMockStore() {
  globalThis.__canaryMockStore = createStore();
  return globalThis.__canaryMockStore;
}

export const mockIds = {
  defaultUserId,
  defaultProjectId,
  defaultWorkflowId,
};
