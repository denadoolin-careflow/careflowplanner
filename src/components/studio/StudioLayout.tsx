import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Header } from "./Header";
import { Footer } from "./Footer";

/** Public CareFlow Studio pages share the Studio header, footer and look. */
export default function StudioLayout() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);
  return (
    <div className="studio min-h-screen">
      <a href="#studio-main" className="sr-only focus:not-sr-only">Skip to content</a>
      <Header />
      <main id="studio-main"><Outlet /></main>
      <Footer />
    </div>
  );
}
