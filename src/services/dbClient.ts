import type { WorkerRequest, WorkerResponse } from '../types/fintech';

class SqliteWorkerClient {
  private worker: Worker;
  private pending = new Map<
    string,
    { resolve: (value: unknown) => void; reject: (err: Error) => void }
  >();

  constructor() {
    this.worker = new Worker(new URL('../workers/sqlite.worker.ts', import.meta.url), {
      type: 'module',
    });

    this.worker.onmessage = (event: MessageEvent<WorkerResponse>) => {
      const { id, ok, data, error } = event.data;
      const entry = this.pending.get(id);
      if (!entry) return;
      this.pending.delete(id);
      if (ok) entry.resolve(data);
      else entry.reject(new Error(error || 'Worker error'));
    };

    this.worker.onerror = (err) => {
      for (const [, entry] of this.pending) {
        entry.reject(new Error(err.message || 'SQLite worker failed'));
      }
      this.pending.clear();
    };
  }

  call<T>(action: WorkerRequest['action'], payload?: Record<string, unknown>): Promise<T> {
    const id = crypto.randomUUID();
    return new Promise((resolve, reject) => {
      this.pending.set(id, {
        resolve: resolve as (value: unknown) => void,
        reject,
      });
      this.worker.postMessage({ id, action, payload } satisfies WorkerRequest);
    });
  }
}

export const dbClient = new SqliteWorkerClient();
