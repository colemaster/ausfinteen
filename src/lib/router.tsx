import React, { useEffect, useState, useCallback } from 'react';

/**
 * Normalize and prepend Astro's configured `BASE_URL` (e.g. `/PersonalFinanceToolkit/`)
 * to internal root-relative paths while leaving external URLs, hashes, and already-prefixed
 * paths untouched. Evaluated dynamically so runtime/test `import.meta.env.BASE_URL` overrides work.
 */
export function getBasePath(): string {
  const raw = (import.meta.env?.BASE_URL as string | undefined) ?? '/';
  if (!raw || raw === '/') return '';
  return ('/' + raw).replace(/\/+/g, '/').replace(/\/$/, '');
}

export function withBasePath(path: string): string {
  if (!path) return getBasePath() || '/';
  if (
    path.startsWith('#') ||
    path.startsWith('?') ||
    path.startsWith('//') ||
    /^[a-zA-Z][a-zA-Z\d+\-.]*:/.test(path)
  ) {
    return path;
  }
  if (!path.startsWith('/')) return path;
  const base = getBasePath();
  if (!base) return path;
  if (path === base || path.startsWith(base + '/') || path.startsWith(base + '?') || path.startsWith(base + '#')) {
    return path;
  }
  return path === '/' ? `${base}/` : `${base}${path}`;
}

export function stripBasePath(pathname: string): string {
  if (!pathname) return '/';
  const base = getBasePath();
  let clean = pathname;
  if (base && (clean === base || clean.startsWith(base + '/'))) {
    clean = clean.slice(base.length) || '/';
  }
  clean = clean.replace(/\/index\.html$/, '').replace(/\/+$/, '');
  return clean || '/';
}

export interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to?: string;
  href?: string;
  replace?: boolean;
}

export function Link({ to, href, children, className, onClick, replace: _replace, ...props }: LinkProps) {
  const rawTarget = to || href || '#';
  const target = withBasePath(rawTarget);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onClick) onClick(e);
  };

  return (
    <a
      href={target}
      className={className}
      onClick={handleClick}
      data-astro-prefetch="hover"
      {...props}
    >
      {children}
    </a>
  );
}

export interface NavLinkProps extends Omit<LinkProps, 'className'> {
  className?: string | ((props: { isActive: boolean }) => string);
}

export function NavLink({ to, href, children, className, ...props }: NavLinkProps) {
  const target = to || href || '#';
  const location = useLocation();
  const normalizedTarget = stripBasePath(target.split('?')[0].split('#')[0]);
  const currentPath = stripBasePath(location.pathname);
  const isActive =
    currentPath === normalizedTarget ||
    (normalizedTarget !== '/' && currentPath.startsWith(normalizedTarget + '/'));

  const computedClassName = typeof className === 'function' ? className({ isActive }) : className;

  return (
    <Link to={target} className={computedClassName} {...props}>
      {children}
    </Link>
  );
}

export function useNavigate() {
  return useCallback((to: string | number, options?: { replace?: boolean }) => {
    if (typeof window === 'undefined') return;
    if (typeof to === 'number') {
      window.history.go(to);
      return;
    }

    const resolved = withBasePath(to);
    const isJsdom = typeof navigator !== 'undefined' && /jsdom/i.test(navigator.userAgent);

    if (isJsdom) {
      if (options?.replace) {
        window.history.replaceState(window.history.state, '', resolved);
      } else {
        window.history.pushState(window.history.state, '', resolved);
      }
      window.dispatchEvent(new PopStateEvent('popstate', { state: window.history.state }));
      window.dispatchEvent(new CustomEvent(URL_PARAMS_EVENT));
      return;
    }

    // Trigger a synthetic anchor click so Astro's ClientRouter intercepts internal
    // navigations with smooth View Transitions when active, falling back to native navigation.
    if (!options?.replace && resolved.startsWith('/')) {
      const anchor = document.createElement('a');
      anchor.href = resolved;
      anchor.style.display = 'none';
      document.body.appendChild(anchor);
      const clickEvt = new MouseEvent('click', { bubbles: true, cancelable: true, view: window });
      const notCancelled = anchor.dispatchEvent(clickEvt);
      anchor.remove();
      if (!notCancelled) return;
    }

    if (options?.replace) {
      window.location.replace(resolved);
    } else {
      window.location.assign(resolved);
    }
  }, []);
}

export function useLocation() {
  const [location, setLocation] = useState(() => ({
    pathname: typeof window !== 'undefined' ? stripBasePath(window.location.pathname) : '/',
    search: typeof window !== 'undefined' ? window.location.search : '',
    hash: typeof window !== 'undefined' ? window.location.hash : '',
  }));

  useEffect(() => {
    const update = () => {
      setLocation({
        pathname: stripBasePath(window.location.pathname),
        search: window.location.search,
        hash: window.location.hash,
      });
    };

    update();
    window.addEventListener('popstate', update);
    window.addEventListener(URL_PARAMS_EVENT, update);
    document.addEventListener('astro:page-load', update);
    return () => {
      window.removeEventListener('popstate', update);
      window.removeEventListener(URL_PARAMS_EVENT, update);
      document.removeEventListener('astro:page-load', update);
    };
  }, []);

  return location;
}

type SearchParamsValue = string | number | boolean;

function toSearchParams(record: Record<string, SearchParamsValue>): URLSearchParams {
  const sp = new URLSearchParams();
  Object.entries(record).forEach(([k, v]) => {
    if (v !== undefined && v !== null) {
      sp.set(k, String(v));
    }
  });
  return sp;
}

export type SearchParamsSetter = (
  next:
    | URLSearchParams
    | Record<string, string | number | boolean>
    | ((prev: URLSearchParams) => URLSearchParams | Record<string, string | number | boolean>),
  options?: { replace?: boolean }
) => void;

export const URL_PARAMS_EVENT = 'urlparamschange';

export function useSearchParams(): [URLSearchParams, SearchParamsSetter] {
  const [searchParams, setSearchParamsState] = useState(() => new URLSearchParams());

  useEffect(() => {
    const update = () => {
      setSearchParamsState(new URLSearchParams(window.location.search));
    };

    update();
    window.addEventListener('popstate', update);
    window.addEventListener(URL_PARAMS_EVENT, update);
    document.addEventListener('astro:page-load', update);
    return () => {
      window.removeEventListener('popstate', update);
      window.removeEventListener(URL_PARAMS_EVENT, update);
      document.removeEventListener('astro:page-load', update);
    };
  }, []);

  const setSearchParams = useCallback(
    (
      next:
        | URLSearchParams
        | Record<string, string | number | boolean>
        | ((prev: URLSearchParams) => URLSearchParams | Record<string, string | number | boolean>),
      options?: { replace?: boolean }
    ) => {
      if (typeof window === 'undefined') return;

      let sp: URLSearchParams;
      if (typeof next === 'function') {
        const result = next(new URLSearchParams(window.location.search));
        sp = result instanceof URLSearchParams ? result : toSearchParams(result);
      } else if (next instanceof URLSearchParams) {
        sp = next;
      } else {
        sp = toSearchParams(next);
      }

      const queryString = sp.toString();
      const newUrl = `${window.location.pathname}${queryString ? '?' + queryString : ''}${window.location.hash}`;

      const historyState = window.history.state;
      if (options?.replace) {
        window.history.replaceState(historyState, '', newUrl);
      } else {
        window.history.pushState(historyState, '', newUrl);
      }

      setSearchParamsState(new URLSearchParams(queryString));
      window.dispatchEvent(new CustomEvent(URL_PARAMS_EVENT));
    },
    []
  );

  return [searchParams, setSearchParams];
}

export function useNavigationType() {
  return 'PUSH';
}
