import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { Logo, MoonAvatar } from "./Brand";
import { useStore } from "../lib/store";

const links = [
  ["/", "Home"],
  ["/search?type=series", "Series"],
  ["/search?type=films", "Films"],
  ["/my-list", "My List"],
];

export default function Nav() {
  const [solid, setSolid] = useState(false);
  const [menu, setMenu] = useState(false);
  const { profile, setProfileId, myList } = useStore();
  const nav = useNavigate();
  const loc = useLocation();
  const menuRef = useRef(null);

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40);
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  useEffect(() => setMenu(false), [loc]);
  useEffect(() => {
    const close = (e) => menuRef.current && !menuRef.current.contains(e.target) && setMenu(false);
    addEventListener("pointerdown", close);
    return () => removeEventListener("pointerdown", close);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        solid ? "bg-night/95 backdrop-blur border-b border-dusk" : "bg-gradient-to-b from-night/90 to-transparent"
      }`}
    >
      <div className="flex items-center gap-8 px-4 sm:px-[4vw] h-16">
        <Link to="/" aria-label="NOCTURO home" className="text-[15px]"><Logo size={26} /></Link>
        <nav className="hidden md:flex gap-6 text-[15px]">
          {links.map(([to, label]) => (
            <NavLink
              key={label}
              to={to}
              end
              className={({ isActive }) =>
                `py-1 transition-colors ${isActive && to === loc.pathname + loc.search ? "text-moon font-semibold" : "text-haze hover:text-moon"}`
              }
            >
              {label}
              {label === "My List" && myList.length > 0 && (
                <span className="ml-1.5 text-xs tabular-nums text-sodium">{myList.length}</span>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-3">
          <button
            onClick={() => nav("/search")}
            className="flex items-center gap-2 rounded-full border border-dusk bg-tide/60 px-3.5 py-2 text-sm text-haze hover:text-moon hover:border-haze transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
            <span className="hidden sm:inline">Search</span>
          </button>

          <div className="relative" ref={menuRef}>
            <button
              onClick={() => setMenu((m) => !m)}
              aria-expanded={menu}
              aria-label="Profile menu"
              className="flex items-center gap-2 rounded-full p-1 hover:bg-tide"
            >
              {profile && <MoonAvatar phase={profile.phase} tint={profile.tint} size={32} />}
            </button>
            {menu && (
              <div className="rise absolute right-0 mt-2 w-56 rounded-xl border border-dusk bg-tide p-2 shadow-2xl shadow-black/50" style={{ animationDuration: ".25s" }}>
                <p className="px-3 py-2 text-sm text-haze">Watching as <span className="text-moon font-semibold">{profile?.name}</span></p>
                <button onClick={() => setProfileId(null)} className="w-full rounded-lg px-3 py-2 text-left text-sm hover:bg-dusk">Switch profile</button>
                <Link to="/my-list" className="block rounded-lg px-3 py-2 text-sm hover:bg-dusk">My List</Link>
                <Link to="/brand" className="block rounded-lg px-3 py-2 text-sm hover:bg-dusk">Brand guidelines</Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
