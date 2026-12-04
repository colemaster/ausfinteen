import { useEffect, useState } from 'react';
import {
  getWakeLockPreference,
  isWakeLockActive,
  isWakeLockSupported,
  releaseWakeLock,
  requestWakeLock,
} from './wakelock-core';

export {
  isWakeLockSupported,
  requestWakeLock,
  releaseWakeLock,
  isWakeLockActive,
  isWakeLockEnabledByUrl,
  getWakeLockPreference,
  setWakeLockPreference,
  syncGlobalWakeLock,
  initGlobalWakeLock,
} from './wakelock-core';

export interface WakeLockState {
  active: boolean;
  supported: boolean;
}

export function useWakeLock(enabled: boolean): WakeLockState {
  const [active, setActive] = useState(false);
  const [supported] = useState(isWakeLockSupported);

  useEffect(() => {
    const shouldRun = enabled && getWakeLockPreference();
    if (!shouldRun) {
      void releaseWakeLock();
      setActive(false);
      return;
    }

    let cancelled = false;
    requestWakeLock().then(ok => {
      if (!cancelled) setActive(ok);
    });

    const onVisibilityChange = () => {
      if (document.visibilityState === 'visible' && !isWakeLockActive()) {
        requestWakeLock().then(ok => {
          if (!cancelled) setActive(ok);
        });
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      cancelled = true;
      document.removeEventListener('visibilitychange', onVisibilityChange);
      void releaseWakeLock();
    };
  }, [enabled]);

  return { active, supported };
}
