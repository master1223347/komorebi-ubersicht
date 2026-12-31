export const schemaVersion = 1;

export function localDateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function localWeekKey(date = new Date()) {
  const monday = new Date(date);
  monday.setDate(monday.getDate() - (monday.getDay() + 6) % 7);
  return localDateKey(monday);
}

export function timerRemaining(timer, now = Date.now()) {
  return timer.deadline == null
    ? Math.max(0, timer.remainingMs)
    : Math.max(0, timer.deadline - now);
}

export function validateScale(scale) {
  return Number.isFinite(scale) && scale >= 0.5 && scale <= 2;
}

// Provider implementations must enforce authorization and conditional writes.
export const disconnectedTasks = Object.freeze({
  async read() {
    return { status: 'disconnected', reason: 'Task account is not connected.' };
  },
  async setCompletion() {
    return { status: 'disconnected', reason: 'Task account is not connected.' };
  }
});

export function createTaskAdapter(provider = disconnectedTasks) {
  return {
    read: () => provider.read(),
    async setCompletion({ id, completed, revision, operationId }) {
      if (typeof id !== 'string' || !id || typeof completed !== 'boolean' ||
          typeof revision !== 'string' || !revision ||
          typeof operationId !== 'string' || !operationId) {
        throw new TypeError('Task writes require an ID, revision and operation ID.');
      }
      return provider.setCompletion({ id, completed, revision, operationId });
    }
  };
}
