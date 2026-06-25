import { installedProviderPlugins } from "@/providers";
import { BackgroundJobManager } from "@/services/platform/background-jobs";
import { EventBus } from "@/services/platform/event-bus";
import { ExecutionEngine } from "@/services/platform/execution-engine";
import { PluginRegistry } from "@/services/platform/plugin-registry";
import { StateManager } from "@/services/platform/state-manager";
import { TaskQueue } from "@/services/platform/task-queue";
import type { PlatformEventMap, PlatformState } from "@/types/platform";
import type { ProviderInvocationContext, ProviderPlugin } from "@/types/services";

const initialPlatformState: PlatformState = {
  plugins: {},
  providers: {},
  tasks: {},
};

class CanaryPlatformRuntime {
  readonly eventBus = new EventBus<PlatformEventMap>();
  readonly stateManager = new StateManager<PlatformState>(initialPlatformState);
  readonly taskQueue = new TaskQueue();
  readonly pluginRegistry = new PluginRegistry();
  readonly backgroundJobs = new BackgroundJobManager(this.eventBus);
  readonly executionEngine = new ExecutionEngine(
    this.pluginRegistry,
    this.eventBus,
    this.stateManager,
    this.taskQueue,
  );

  constructor() {
    this.registerProviders(installedProviderPlugins);
  }

  registerProviders(providers = installedProviderPlugins) {
    this.pluginRegistry.registerProviders(providers);

    const context: ProviderInvocationContext = {
      emit: (event, payload) => {
        this.eventBus.publish("provider:invoked", {
          providerId: "platform",
          capability: "workflow",
          request: {
            taskType: "workflow",
            input: payload,
            options: { event },
          },
        });
      },
      enqueueTask: async (type, payload) =>
        this.taskQueue.enqueue({
          id: `${type}-${Date.now()}`,
          type,
          payload,
          run: async () => undefined,
        }),
      getState: () => this.stateManager.getState(),
    };

    this.stateManager.update((state) => {
      const plugins = { ...state.plugins };
      const providerState = { ...state.providers };

      for (const provider of providers) {
        plugins[provider.manifest.id] = provider.manifest;
        providerState[provider.manifest.id] = provider.getSummary();
        this.eventBus.publish("plugin:registered", {
          pluginId: provider.manifest.id,
          kind: provider.manifest.kind,
        });
        this.backgroundJobs.registerMany(provider.manifest.backgroundJobs);
      }

      return {
        ...state,
        plugins,
        providers: providerState,
      };
    });

    for (const provider of providers) {
      void this.initializeProvider(provider, context);
    }
  }

  private async initializeProvider(provider: ProviderPlugin, context: ProviderInvocationContext) {
    await provider.setup?.(context);
  }
}

export const platformRuntime = new CanaryPlatformRuntime();
