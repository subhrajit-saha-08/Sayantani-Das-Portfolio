import { useCallback, useEffect, useState } from "react";
import { NAV, type Page } from "./data";
import { Footer, Header } from "./components/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Blogs from "./pages/Blogs";
import Achievements from "./pages/Achievements";
import Contact from "./pages/Contact";

const readHash = (): { page: Page; postId: number | null } => {
  const clean = window.location.hash.replace(/^#\/?/, "");
  const [rawPage, rawId] = clean.split("/");
  const page: Page = NAV.some((n) => n.id === rawPage) ? (rawPage as Page) : "home";
  const parsedId = page === "blogs" && rawId ? Number(rawId) : NaN;
  const postId = Number.isInteger(parsedId) && parsedId > 0 ? parsedId : null;
  return { page, postId };
};

export default function App() {
  const [{ page, postId: selectedPostId }, setRoute] = useState(readHash);

  useEffect(() => {
    const onHash = () => {
      setRoute(readHash());
      window.scrollTo({ top: 0 });
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const go = useCallback((p: Page, postId?: number) => {
    const nextPostId = p === "blogs" && postId ? postId : null;
    window.location.hash = nextPostId ? `/${p}/${nextPostId}` : `/${p}`;
    setRoute({ page: p, postId: nextPostId });
    window.scrollTo({ top: 0 });
  }, []);

  return (
    <div className="flex min-h-screen flex-col">
      <Header page={page} go={go} />
      <main className="flex-1" key={page}>
        {page === "home" && <Home go={go} />}
        {page === "about" && <About go={go} />}
        {page === "blogs" && <Blogs selectedPostId={selectedPostId} go={go} />}
        {page === "achievements" && <Achievements go={go} />}
        {page === "contact" && <Contact />}
      </main>
      <Footer go={go} />
    </div>
  );
}
