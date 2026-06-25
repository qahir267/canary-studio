type EventHandler<TPayload> = (payload: TPayload) => void;

export class EventBus<TEvents extends Record<string, unknown>> {
  private listeners = new Map<keyof TEvents, Set<EventHandler<TEvents[keyof TEvents]>>>();

  subscribe<TKey extends keyof TEvents>(event: TKey, handler: EventHandler<TEvents[TKey]>) {
    const existing = this.listeners.get(event) ?? new Set();
    existing.add(handler as EventHandler<TEvents[keyof TEvents]>);
    this.listeners.set(event, existing);

    return () => {
      existing.delete(handler as EventHandler<TEvents[keyof TEvents]>);
      if (existing.size === 0) {
        this.listeners.delete(event);
      }
    };
  }

  publish<TKey extends keyof TEvents>(event: TKey, payload: TEvents[TKey]) {
    const handlers = this.listeners.get(event);
    if (!handlers) {
      return;
    }

    for (const handler of handlers) {
      handler(payload as TEvents[keyof TEvents]);
    }
  }
}
