import { useCallback, useEffect, useState } from "react";

function parsePath(pathname) {
  const path = pathname || "/";

  if (path === "/favoritos") {
    return { page: "favorites", pokemonId: null };
  }

  const detailMatch = path.match(/^\/pokemon\/([^/]+)$/);
  if (detailMatch) {
    return { page: "detail", pokemonId: decodeURIComponent(detailMatch[1]) };
  }

  return { page: "explorer", pokemonId: null };
}

export function useRouter() {
  const [route, setRoute] = useState(() =>
    parsePath(window.location.pathname)
  );

  useEffect(() => {
    const onPopState = () => {
      setRoute(parsePath(window.location.pathname));
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const navigate = useCallback((path) => {
    window.history.pushState({}, "", path);
    setRoute(parsePath(path));
  }, []);

  const goBack = useCallback(() => {
    window.history.back();
  }, []);

  return { route, navigate, goBack };
}
