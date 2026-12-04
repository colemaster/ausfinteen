import { useState, useCallback, useEffect, useRef } from 'react';
import { useSearchParams } from '@/lib/router';

type Primitive = string | number | boolean;
type ParamDefaults = Record<string, Primitive>;

/**
 * Sync calculator/view state to/from URL query params.
 * Supports string, number, and boolean (`true`/`1` and `false`/`0`) values.
 * Also reacts when `defaults` update (e.g. Portfolio or TeenProfile store hydration)
 * for keys not explicitly overridden in the URL.
 */
export function useUrlParams<T extends ParamDefaults>(
  defaults: T,
): [T, (updates: Partial<T>) => void] {
  const [searchParams, setSearchParams] = useSearchParams();
  const defaultsRef = useRef(defaults);
  defaultsRef.current = defaults;
  const clearedKeysRef = useRef<Set<string>>(new Set());

  const parseWithDefaults = useCallback(
    (defs: T): T => {
      const next = { ...defs } as T;
      for (const key in defs) {
        const raw = searchParams.get(key);
        if (raw === null) {
          if (clearedKeysRef.current.has(key) && typeof defs[key] === 'string') {
            (next as Record<string, Primitive>)[key] = '';
          }
          continue;
        }
        clearedKeysRef.current.delete(key);
        const def = defs[key];
        if (typeof def === 'number') {
          const n = parseFloat(raw);
          if (Number.isFinite(n)) (next as Record<string, Primitive>)[key] = n;
        } else if (typeof def === 'boolean') {
          if (raw === 'true' || raw === '1') {
            (next as Record<string, Primitive>)[key] = true;
          } else if (raw === 'false' || raw === '0') {
            (next as Record<string, Primitive>)[key] = false;
          }
        } else {
          (next as Record<string, Primitive>)[key] = raw;
        }
      }
      return next;
    },
    [searchParams],
  );

  const [state, setState] = useState<T>(() => parseWithDefaults(defaults));

  const defaultsSignature = JSON.stringify(defaults);

  useEffect(() => {
    setState(parseWithDefaults(defaultsRef.current));
  }, [parseWithDefaults, defaultsSignature]);

  const setParams = useCallback(
    (updates: Partial<T>) => {
      setState(prev => ({ ...prev, ...updates }));

      if (typeof window === 'undefined') return;
      const p = new URLSearchParams(window.location.search);
      for (const key in updates) {
        const val = updates[key];
        if (val === undefined || val === '') {
          clearedKeysRef.current.add(key);
          p.delete(key);
        } else {
          clearedKeysRef.current.delete(key);
          p.set(key, String(val));
        }
      }
      setSearchParams(p, { replace: true });
    },
    [setSearchParams],
  );

  return [state, setParams];
}
