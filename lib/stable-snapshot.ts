/**
 * Returns a getSnapshot function that reuses the same reference until the
 * serialized value changes (required by useSyncExternalStore).
 */
export function createStableSnapshotReader<T>(read: () => T): () => T {
  let cached: T;
  let cachedKey: string | null = null;
  let hasCache = false;

  return () => {
    const value = read();
    const key = JSON.stringify(value);
    if (!hasCache || key !== cachedKey) {
      hasCache = true;
      cachedKey = key;
      cached = value;
    }
    return cached;
  };
}

/** Stable empty references for getServerSnapshot */
export const EMPTY_ARRAY: never[] = [];
