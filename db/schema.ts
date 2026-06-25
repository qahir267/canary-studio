import {
  boolean,
  integer,
  jsonb,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";

export const assetTypeEnum = pgEnum("asset_type", ["image", "video", "audio", "music", "document"]);
export const generationStatusEnum = pgEnum("generation_status", [
  "queued",
  "running",
  "completed",
  "cancelled",
  "failed",
  "retry",
]);

export const projectStatusEnum = pgEnum("project_status", ["active", "archived", "template"]);

export const usersTable = pgTable("users", {
  id: uuid("id").defaultRandom().primaryKey(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  passwordHash: text("password_hash"),
  name: varchar("name", { length: 255 }).notNull(),
  avatarUrl: text("avatar_url"),
  role: varchar("role", { length: 50 }).notNull().default("member"),
  isGuest: boolean("is_guest").notNull().default(false),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const projectsTable = pgTable("projects", {
  id: uuid("id").defaultRandom().primaryKey(),
  ownerId: uuid("owner_id").notNull().references(() => usersTable.id),
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description"),
  status: projectStatusEnum("status").notNull().default("active"),
  notes: text("notes").notNull().default(""),
  lastPrompt: text("last_prompt"),
  folder: varchar("folder", { length: 120 }).notNull().default("Inbox"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const workflowsTable = pgTable("workflows", {
  id: uuid("id").defaultRandom().primaryKey(),
  projectId: uuid("project_id").references(() => projectsTable.id),
  ownerId: uuid("owner_id").notNull().references(() => usersTable.id),
  name: varchar("name", { length: 255 }).notNull(),
  graph: jsonb("graph").notNull(),
  isFavorite: boolean("is_favorite").notNull().default(false),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const providersTable = pgTable("providers", {
  id: varchar("id", { length: 100 }).primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  kind: varchar("kind", { length: 50 }).notNull().default("provider"),
  version: varchar("version", { length: 50 }).notNull(),
  status: varchar("status", { length: 50 }).notNull(),
  capabilities: jsonb("capabilities").notNull(),
  supportedModels: jsonb("supported_models").notNull().default([]),
  pricing: jsonb("pricing").notNull().default({}),
  rateLimits: jsonb("rate_limits").notNull().default({}),
  healthStatus: varchar("health_status", { length: 50 }).notNull().default("unknown"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const apiKeysTable = pgTable("api_keys", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").notNull().references(() => usersTable.id),
  providerId: varchar("provider_id", { length: 100 }).notNull().references(() => providersTable.id),
  label: varchar("label", { length: 120 }).notNull(),
  maskedKey: varchar("masked_key", { length: 255 }).notNull(),
  encryptedKey: text("encrypted_key").notNull(),
  lastValidatedAt: timestamp("last_validated_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const settingsTable = pgTable("settings", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").notNull().references(() => usersTable.id).unique(),
  theme: varchar("theme", { length: 50 }).notNull().default("dark"),
  autosaveIntervalSeconds: integer("autosave_interval_seconds").notNull().default(10),
  defaultProjectId: uuid("default_project_id"),
  preferences: jsonb("preferences").notNull().default({}),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const generationsTable = pgTable("generations", {
  id: uuid("id").defaultRandom().primaryKey(),
  projectId: uuid("project_id").notNull().references(() => projectsTable.id),
  assetId: uuid("asset_id"),
  workflowId: uuid("workflow_id").references(() => workflowsTable.id),
  providerId: varchar("provider_id", { length: 100 }).notNull().references(() => providersTable.id),
  prompt: text("prompt").notNull(),
  settings: jsonb("settings").notNull(),
  status: generationStatusEnum("status").notNull().default("queued"),
  progress: integer("progress").notNull().default(0),
  logs: jsonb("logs").notNull().default([]),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const assetsTable = pgTable("assets", {
  id: uuid("id").defaultRandom().primaryKey(),
  projectId: uuid("project_id").notNull().references(() => projectsTable.id),
  generationId: uuid("generation_id").references(() => generationsTable.id),
  ownerId: uuid("owner_id").notNull().references(() => usersTable.id),
  type: assetTypeEnum("type").notNull(),
  name: varchar("name", { length: 255 }).notNull(),
  thumbnailUrl: text("thumbnail_url").notNull(),
  previewUrl: text("preview_url").notNull(),
  metadata: jsonb("metadata").notNull().default({}),
  prompt: text("prompt").notNull(),
  providerId: varchar("provider_id", { length: 100 }).notNull().references(() => providersTable.id),
  generationSettings: jsonb("generation_settings").notNull().default({}),
  tags: jsonb("tags").notNull().default([]),
  folder: varchar("folder", { length: 120 }).notNull().default("Inbox"),
  isFavorite: boolean("is_favorite").notNull().default(false),
  isArchived: boolean("is_archived").notNull().default(false),
  isDeleted: boolean("is_deleted").notNull().default(false),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const projectVersionsTable = pgTable("project_versions", {
  id: uuid("id").defaultRandom().primaryKey(),
  projectId: uuid("project_id").notNull().references(() => projectsTable.id),
  versionLabel: varchar("version_label", { length: 120 }).notNull(),
  snapshot: jsonb("snapshot").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const projectChatsTable = pgTable("project_chats", {
  id: uuid("id").defaultRandom().primaryKey(),
  projectId: uuid("project_id").notNull().references(() => projectsTable.id),
  role: varchar("role", { length: 50 }).notNull(),
  content: text("content").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const projectExportsTable = pgTable("project_exports", {
  id: uuid("id").defaultRandom().primaryKey(),
  projectId: uuid("project_id").notNull().references(() => projectsTable.id),
  assetIds: jsonb("asset_ids").notNull().default([]),
  destination: varchar("destination", { length: 255 }).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});
