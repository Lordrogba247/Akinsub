import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * ScrollToTop
 * -------------------------
 * Automatically jumps the page to the top immediately whenever the
 * route changes, so every page starts from the top before the slide-in.
 */
export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    // Jump to top immediately so the slide-in animation plays from the very top
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname]);

  return null;
}
