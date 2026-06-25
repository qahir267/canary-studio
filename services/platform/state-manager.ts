type StateListener<TState> = (state: TState) => void;

export class StateManager<TState> {
  private state: TState;
  private listeners = new Set<StateListener<TState>>();

  constructor(initialState: TState) {
    this.state = initialState;
  }

  getState() {
    return this.state;
  }

  setState(nextState: TState) {
    this.state = nextState;
    this.notify();
  }

  update(updater: (state: TState) => TState) {
    this.state = updater(this.state);
    this.notify();
  }

  subscribe(listener: StateListener<TState>) {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify() {
    for (const listener of this.listeners) {
      listener(this.state);
    }
  }
}
