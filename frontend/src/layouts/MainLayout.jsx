import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import StickyButtons from "../components/StickyButtons";
import ScrollProgress from "../components/ui/ScrollProgress";

export default function MainLayout({ children }) {
  const { pathname } = useLocation();

  // Always start a new page at the top.
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return (
    <div className="flex flex-col min-h-screen bg-canvas text-foreground">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-surface focus:px-4 focus:py-2 focus:rounded-full focus:shadow-lg"
      >
        Skip to content
      </a>
      <ScrollProgress />
      <Header />
      <main id="main" className="grow">
        {children}
      </main>
      <Footer />
      <StickyButtons />
    </div>
  );
}
