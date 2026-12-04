/**
 * High-performance True LRU Memoization utility for client-side financial calculations.
 * Prevents redundant computations when parameters remain identical across re-renders.
 */
function makeKey(args: readonly unknown[]): string {
  if (args.length === 1) {
    const a = args[0];
    if (typeof a === 'number') return `n:${Object.is(a, -0) ? '-0' : a}`;
    if (typeof a === 'string') return `s:${a}`;
    if (typeof a === 'boolean') return `b:${a}`;
    if (a === undefined) return 'u:';
    if (a === null) return 'l:';
  }
  return JSON.stringify(args, (_k, v) => (v === undefined ? '__undef__' : v));
}

export function memoize<TArgs extends readonly unknown[], TResult>(
  fn: (...args: TArgs) => TResult,
  maxCacheSize = 200,
): (...args: TArgs) => TResult {
  const cache = new Map<string, TResult>();

  return (...args: TArgs): TResult => {
    const key = makeKey(args);
    if (cache.has(key)) {
      const value = cache.get(key) as TResult;
      // Refresh insertion order for true Least-Recently-Used eviction
      cache.delete(key);
      cache.set(key, value);
      return value;
    }

    const result = fn(...args);

    if (cache.size >= maxCacheSize) {
      const oldestKey = cache.keys().next().value;
      if (oldestKey !== undefined) {
        cache.delete(oldestKey);
      }
    }

    cache.set(key, result);
    return result;
  };
}
