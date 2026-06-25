import type { InferInsertModel, InferSelectModel } from "drizzle-orm";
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

export type UserRecord = InferSelectModel<typeof usersTable>;
export type NewUserRecord = InferInsertModel<typeof usersTable>;
export type ProjectRecord = InferSelectModel<typeof projectsTable>;
export type NewProjectRecord = InferInsertModel<typeof projectsTable>;
export type WorkflowRecord = InferSelectModel<typeof workflowsTable>;
export type NewWorkflowRecord = InferInsertModel<typeof workflowsTable>;
export type AssetRecord = InferSelectModel<typeof assetsTable>;
export type NewAssetRecord = InferInsertModel<typeof assetsTable>;
export type GenerationRecord = InferSelectModel<typeof generationsTable>;
export type NewGenerationRecord = InferInsertModel<typeof generationsTable>;
export type ProviderRecord = InferSelectModel<typeof providersTable>;
export type NewProviderRecord = InferInsertModel<typeof providersTable>;
export type SettingsRecord = InferSelectModel<typeof settingsTable>;
export type NewSettingsRecord = InferInsertModel<typeof settingsTable>;
export type ApiKeyRecord = InferSelectModel<typeof apiKeysTable>;
export type NewApiKeyRecord = InferInsertModel<typeof apiKeysTable>;
export type ProjectVersionRecord = InferSelectModel<typeof projectVersionsTable>;
export type NewProjectVersionRecord = InferInsertModel<typeof projectVersionsTable>;
export type ProjectChatRecord = InferSelectModel<typeof projectChatsTable>;
export type NewProjectChatRecord = InferInsertModel<typeof projectChatsTable>;
export type ProjectExportRecord = InferSelectModel<typeof projectExportsTable>;
export type NewProjectExportRecord = InferInsertModel<typeof projectExportsTable>;
