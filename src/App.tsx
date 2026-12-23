import { useCallback, useEffect, useState } from "react";
import { NAV, type Page } from "./data";
import { Footer, Header } from "./components/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Blogs from "./pages/Blogs";
import Achievements from "./pages/Achievements";
import Contact from "./pages/Contact";

const readHash = (): Page => {
  const h = window.location.hash.replace("#/", "").replace("#", "") as Page;
  return NAV.some((n) => n.id === h) ? h : "home";
};

export default function App() {
  const [page, setPage] = useState<Page>(readHash);
  const [selectedPostId, setSelectedPostId] = useState<number | null>(null);

  useEffect(() => {
    const onHash = () => {
      setPage(readHash());
      setSelectedPostId(null);
      window.scrollTo({ top: 0 });
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const go = useCallback((p: Page, postId?: number) => {
    window.location.hash = "/" + p;
    setPage(p);
    setSelectedPostId(postId ?? null);
    if (!postId) {
      window.scrollTo({ top: 0 });
    }
  }, []);

  return (
    <div className="flex min-h-screen flex-col">
      <Header page={page} go={go} />
      <main className="flex-1" key={page}>
        {page === "home" && <Home go={go} />}
        {page === "about" && <About go={go} />}
        {page === "blogs" && <Blogs selectedPostId={selectedPostId} />}
        {page === "achievements" && <Achievements go={go} />}
        {page === "contact" && <Contact />}
      </main>
      <Footer go={go} />
    </div>
  );
}
