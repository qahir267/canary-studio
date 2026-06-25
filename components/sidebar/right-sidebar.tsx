import { HistoryQueue } from "@/components/sidebar/history-queue";
import { RecentOutput } from "@/components/sidebar/recent-output";
import { SystemMetrics } from "@/components/sidebar/system-metrics";

export function RightSidebar() {
  return (
    <aside className="grid gap-5">
      <SystemMetrics />
      <RecentOutput />
      <HistoryQueue />
    </aside>
  );
}
