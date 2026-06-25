import type { EventBus } from "@/services/platform/event-bus";
import type { PluginRegistry } from "@/services/platform/plugin-registry";
import type { StateManager } from "@/services/platform/state-manager";
import type { TaskQueue } from "@/services/platform/task-queue";
import type { PlatformEventMap, PlatformState } from "@/types/platform";
import type { ProviderCapabilityType, ProviderInvocationContext, ProviderRequest, ProviderResponse } from "@/types/services";

export class ExecutionEngine {
  constructor(
    private readonly registry: PluginRegistry,
    private readonly eventBus: EventBus<PlatformEventMap>,
    private readonly stateManager: StateManager<PlatformState>,
    private readonly taskQueue: TaskQueue,
  ) {}

  async executeCapability(
    capability: ProviderCapabilityType,
    request: ProviderRequest,
    preferredProviderId?: string,
  ) {
    const provider =
      (preferredProviderId ? this.registry.getProvider(preferredProviderId) : null) ??
      this.registry.findProvidersByCapability(capability)[0] ??
      null;

    if (!provider) {
      throw new Error(`No provider registered for capability "${capability}"`);
    }

    const handler = provider.manifest.capabilities.find((entry) => entry.type === capability)?.handler;
    if (!handler) {
      throw new Error(`Provider "${provider.manifest.id}" does not implement capability "${capability}"`);
    }

    const taskId = `${provider.manifest.id}-${capability}-${Date.now()}`;
    this.stateManager.update((state) => ({
      ...state,
      tasks: {
        ...state.tasks,
        [taskId]: {
          id: taskId,
          type: "provider-execution",
          status: "queued",
          providerId: provider.manifest.id,
          capability,
        },
      },
    }));
    this.eventBus.publish("task:queued", { taskId, type: "provider-execution" });

    await this.taskQueue.enqueue({
      id: taskId,
      type: "provider-execution",
      payload: request,
      run: async () => {
        this.stateManager.update((state) => ({
          ...state,
          tasks: {
            ...state.tasks,
            [taskId]: {
              ...state.tasks[taskId],
              status: "running",
            },
          },
        }));
        this.eventBus.publish("task:started", { taskId, type: "provider-execution" });
        this.eventBus.publish("provider:invoked", {
          providerId: provider.manifest.id,
          capability,
          request,
        });

        const context: ProviderInvocationContext = {
          emit: (event, payload) => {
            this.eventBus.publish("provider:invoked", {
              providerId: provider.manifest.id,
              capability,
              request: {
                taskType: capability,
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

        try {
          const response = await handler(request, context);
          this.stateManager.update((state) => ({
            ...state,
            tasks: {
              ...state.tasks,
              [taskId]: {
                ...state.tasks[taskId],
                status: "completed",
              },
            },
          }));
          this.eventBus.publish("provider:completed", {
            providerId: provider.manifest.id,
            capability,
            response,
          });
          this.eventBus.publish("task:completed", { taskId, type: "provider-execution" });
        } catch (error) {
          const message = error instanceof Error ? error.message : "Unknown provider execution error";
          this.stateManager.update((state) => ({
            ...state,
            tasks: {
              ...state.tasks,
              [taskId]: {
                ...state.tasks[taskId],
                status: "failed",
                error: message,
              },
            },
          }));
          this.eventBus.publish("provider:failed", {
            providerId: provider.manifest.id,
            capability,
            error: message,
          });
          this.eventBus.publish("task:failed", { taskId, type: "provider-execution", error: message });
          throw error;
        }
      },
    });

    return taskId;
  }

  async invoke(request: ProviderRequest, preferredProviderId?: string): Promise<{ taskId: string }> {
    const taskId = await this.executeCapability(request.taskType, request, preferredProviderId);
    return { taskId };
  }

  createMockResponse(providerId: string, capability: ProviderCapabilityType, output: unknown): ProviderResponse {
    return {
      providerId,
      capability,
      output,
      logs: [`Executed ${capability} using provider plugin ${providerId}`],
    };
  }
}
