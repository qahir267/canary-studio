import type { PluginBackgroundJobDefinition } from "@/types/plugin";
import type { EventBus } from "@/services/platform/event-bus";
import type { PlatformEventMap } from "@/types/platform";

export class BackgroundJobManager {
  private jobs = new Map<string, PluginBackgroundJobDefinition>();

  constructor(private readonly eventBus: EventBus<PlatformEventMap>) {}

  register(job: PluginBackgroundJobDefinition) {
    this.jobs.set(job.id, job);
    this.eventBus.publish("job:registered", { jobId: job.id, definition: job });
  }

  registerMany(jobs: PluginBackgroundJobDefinition[] = []) {
    for (const job of jobs) {
      this.register(job);
    }
  }

  trigger(jobId: string) {
    if (!this.jobs.has(jobId)) {
      return false;
    }

    this.eventBus.publish("job:triggered", { jobId });
    return true;
  }

  list() {
    return [...this.jobs.values()];
  }
}
