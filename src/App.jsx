import { Link, Route, Routes, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Nav from "./components/Nav";
import { Logo } from "./components/Brand";
import { useStore } from "./lib/store";
import Home from "./pages/Home";
import Title from "./pages/Title";
import Watch from "./pages/Watch";
import Search from "./pages/Search";
import MyList from "./pages/MyList";
import Profiles from "./pages/Profiles";
import BrandKit from "./pages/BrandKit";
import NotFound from "./pages/NotFound";

function Footer() {
  return (
    <footer className="border-t border-dusk px-4 py-12 text-sm text-haze sm:px-[4vw]">
      <div className="flex flex-wrap items-start justify-between gap-8">
        <div className="max-w-sm">
          <Logo size={22} className="text-[13px] text-moon" />
          <p className="mt-4 leading-relaxed">A design prototype. Video clips are open-licence films from the Blender Foundation and MDN; stills are placeholders from picsum.photos.</p>
        </div>
        <nav className="flex gap-6">
          <Link to="/brand" className="hover:text-moon">Brand guidelines</Link>
          <Link to="/search" className="hover:text-moon">Search</Link>
          <Link to="/my-list" className="hover:text-moon">My List</Link>
        </nav>
      </div>
    </footer>
  );
}

function Toast() {
  const { toast } = useStore();
  return (
    <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 z-[60] flex justify-center px-4">
      {toast && (
        <div key={toast} className="rise rounded-full bg-moon px-5 py-3 text-sm font-semibold text-night shadow-2xl shadow-black/60" style={{ animationDuration: ".3s" }}>
          {toast}
        </div>
      )}
    </div>
  );
}

export default function App() {
  const { profile } = useStore();
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);

  if (!profile) return <Profiles />;
  const watching = pathname.startsWith("/watch/");

  return (
    <>
      {!watching && <Nav />}
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/title/:id" element={<Title />} />
          <Route path="/watch/:id" element={<Watch />} />
          <Route path="/search" element={<Search />} />
          <Route path="/my-list" element={<MyList />} />
          <Route path="/brand" element={<BrandKit />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      {!watching && <Footer />}
      <Toast />
    </>
  );
}
