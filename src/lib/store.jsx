import { createContext, useContext, useEffect, useState } from "react";

const read = (k, fallback) => {
  try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : fallback; } catch { return fallback; }
};
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private mode */ } };

// Each profile gets a moon phase as its avatar (0 = new moon … 1 = full).
export const PROFILES = [
  { id: "adnan", name: "Adnan", phase: 0.62, tint: "#FFB347" },
  { id: "layla", name: "Layla", phase: 0.3, tint: "#E6EAF8" },
  { id: "kids", name: "Kids", phase: 1, tint: "#79E2C0" },
  { id: "guest", name: "Guest", phase: 0.12, tint: "#8E95BD" },
];

const Ctx = createContext(null);

export function StoreProvider({ children }) {
  const [profileId, setProfileId] = useState(() => read("nocturo.profile", null));
  const [lists, setLists] = useState(() => read("nocturo.lists", {}));
  const [toast, setToast] = useState(null);

  useEffect(() => write("nocturo.profile", profileId), [profileId]);
  useEffect(() => write("nocturo.lists", lists), [lists]);
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  const profile = PROFILES.find((p) => p.id === profileId) ?? null;
  const myList = (profileId && lists[profileId]) || [];
  const inList = (id) => myList.includes(id);
  const toggleList = (t) => {
    const has = inList(t.id);
    setLists((l) => ({ ...l, [profileId]: has ? myList.filter((x) => x !== t.id) : [t.id, ...myList] }));
    setToast(has ? `Removed ${t.title} from My List` : `Added ${t.title} to My List`);
  };

  return (
    <Ctx.Provider value={{ profile, setProfileId, myList, inList, toggleList, toast }}>
      {children}
    </Ctx.Provider>
  );
}

export const useStore = () => useContext(Ctx);
