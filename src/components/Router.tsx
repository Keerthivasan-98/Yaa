import React, {createContext, useCallback, useContext, useEffect, useState} from 'react';

interface RouterContextValue {
  pathname: string;
  search: string;
  navigate: (to: string, options?: {replace?: boolean}) => void;
  getQueryParam: (key: string) => string;
}

const RouterContext = createContext<RouterContextValue>({
  pathname: '/',
  search: '',
  navigate: () => {},
  getQueryParam: () => '',
});

function normalizePath(raw: string): string {
  const cleaned = raw.replace(/\/+$/, '');
  return cleaned === '' ? '/' : cleaned;
}

export function RouterProvider({children}: {children: React.ReactNode}) {
  const [location, setLocation] = useState<{pathname: string; search: string}>(() => ({
    pathname: normalizePath(window.location.pathname),
    search: window.location.search,
  }));

  useEffect(() => {
    const handlePop = () => {
      setLocation({
        pathname: normalizePath(window.location.pathname),
        search: window.location.search,
      });
    };
    window.addEventListener('popstate', handlePop);
    return () => window.removeEventListener('popstate', handlePop);
  }, []);

  const navigate = useCallback((to: string, options?: {replace?: boolean}) => {
    if (to.startsWith('#')) {
      const target = document.getElementById(to.slice(1));
      if (target) {
        target.scrollIntoView({behavior: 'smooth'});
      }
      return;
    }

    const [pathAndQuery, hash] = to.split('#');
    const [rawPath, rawSearch = ''] = (pathAndQuery || '/').split('?');
    const nextPathname = normalizePath(rawPath.startsWith('/') ? rawPath : `/${rawPath}`);
    const nextSearch = rawSearch ? `?${rawSearch}` : '';
    const fullUrl = `${nextPathname}${nextSearch}${hash ? `#${hash}` : ''}`;

    if (options?.replace) {
      window.history.replaceState({}, '', fullUrl);
    } else {
      window.history.pushState({}, '', fullUrl);
    }

    setLocation({pathname: nextPathname, search: nextSearch});

    if (hash) {
      window.requestAnimationFrame(() => {
        const el = document.getElementById(hash);
        if (el) el.scrollIntoView({behavior: 'smooth'});
      });
    } else {
      window.scrollTo({top: 0, behavior: 'auto'});
    }
  }, []);

  const getQueryParam = useCallback(
    (key: string) => new URLSearchParams(location.search).get(key) || '',
    [location.search],
  );

  return (
    <RouterContext.Provider value={{pathname: location.pathname, search: location.search, navigate, getQueryParam}}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  return useContext(RouterContext);
}

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
}

export function Link({to, onClick, children, ...rest}: LinkProps) {
  const {navigate} = useRouter();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onClick) onClick(e);
    if (e.defaultPrevented) return;
    if (
      e.button !== 0 ||
      e.metaKey ||
      e.altKey ||
      e.ctrlKey ||
      e.shiftKey ||
      rest.target === '_blank' ||
      to.startsWith('http') ||
      to.startsWith('mailto:') ||
      to.startsWith('tel:')
    ) {
      return;
    }
    e.preventDefault();
    navigate(to);
  };

  return (
    <a href={to} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
