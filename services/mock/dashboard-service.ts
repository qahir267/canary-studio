import {
  activityFeed,
  creditsLedger,
  dashboardMetrics,
  favoriteWorkflows,
  gpuClusters,
  notifications,
  quickActions,
  recentProjects,
  trendingModels,
} from "@/lib/mock/studio";
import { platformRuntime } from "@/services/platform/runtime";

export function getDashboardSnapshot() {
  return {
    metrics: dashboardMetrics,
    quickActions,
    recentProjects,
    providers: platformRuntime.pluginRegistry.listProviders(),
    gpuClusters,
    creditsLedger,
    notifications,
    activityFeed,
    trendingModels,
    favoriteWorkflows,
  };
}
