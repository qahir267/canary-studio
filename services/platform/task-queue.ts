type QueueTask<TPayload = unknown> = {
  id: string;
  type: string;
  payload: TPayload;
  run: () => Promise<void>;
};

export class TaskQueue {
  private queue: QueueTask[] = [];
  private running = false;

  async enqueue(task: QueueTask) {
    this.queue.push(task);
    void this.drain();
    return task.id;
  }

  getPendingTasks() {
    return [...this.queue];
  }

  private async drain() {
    if (this.running) {
      return;
    }

    this.running = true;

    while (this.queue.length > 0) {
      const task = this.queue.shift();
      if (!task) {
        continue;
      }

      await task.run();
    }

    this.running = false;
  }
}
