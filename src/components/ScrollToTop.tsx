import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/** Each Webflow page used to load at the top; keep that when the router changes pages. */
export function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
