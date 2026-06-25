import type { AssetRecord, GenerationRecord, ProjectRecord, ProviderRecord, SettingsRecord, UserRecord, WorkflowRecord } from "@/db/models";

export type Asset = AssetRecord;
export type Generation = GenerationRecord;
export type Project = ProjectRecord;
export type ProviderConnection = ProviderRecord;
export type UserProfile = UserRecord;
export type Workflow = WorkflowRecord;
export type UserSettings = SettingsRecord;

export type AssetSort = "newest" | "oldest" | "name";
export type AssetFolder = "Inbox" | "Campaign" | "Archive" | "Favorites";
