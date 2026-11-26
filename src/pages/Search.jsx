import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { GENRES, TITLES } from "../lib/data";
import Card from "../components/Card";

const isSeries = (t) => /season/.test(t.length);

export default function Search() {
  const [params, setParams] = useSearchParams();
  const q = params.get("q") ?? "";
  const genre = params.get("genre");
  const type = params.get("type");

  const set = (k, v) => {
    const next = new URLSearchParams(params);
    v ? next.set(k, v) : next.delete(k);
    setParams(next, { replace: true });
  };

  const results = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return TITLES.filter((t) =>
      (!needle || `${t.title} ${t.genres.join(" ")} ${t.desc} ${t.cast.join(" ")}`.toLowerCase().includes(needle)) &&
      (!genre || t.genres.includes(genre)) &&
      (!type || (type === "series" ? isSeries(t) : !isSeries(t)))
    );
  }, [q, genre, type]);

  const heading = type === "series" ? "Series" : type === "films" ? "Films" : "Search";

  return (
    <div className="px-4 pb-20 pt-28 sm:px-[4vw]">
      <h1 className="font-display text-6xl font-black uppercase">{heading}</h1>
      <label className="mt-6 flex max-w-2xl items-center gap-3 border-b-2 border-dusk pb-3 focus-within:border-sodium transition-colors">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-haze" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
        <input
          autoFocus
          value={q}
          onChange={(e) => set("q", e.target.value)}
          placeholder="Titles, people, genres"
          aria-label="Search titles"
          className="w-full bg-transparent text-2xl outline-none placeholder:text-haze/60"
        />
        {q && <button onClick={() => set("q", "")} className="text-sm text-haze hover:text-moon">Clear</button>}
      </label>

      <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filter by genre">
        {GENRES.map((g) => {
          const on = g === genre;
          return (
            <button
              key={g}
              onClick={() => set("genre", on ? null : g)}
              aria-pressed={on}
              className={`rounded-full border px-3.5 py-1.5 text-sm transition-colors ${on ? "border-sodium bg-sodium text-night font-semibold" : "border-dusk text-haze hover:border-haze hover:text-moon"}`}
            >
              {g}
            </button>
          );
        })}
      </div>

      <p className="mt-8 text-sm text-haze" aria-live="polite">
        {results.length} {results.length === 1 ? "title" : "titles"}
      </p>

      {results.length ? (
        <div className="mt-4 grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {results.map((t) => <Card key={t.id} t={t} className="!w-full" />)}
        </div>
      ) : (
        <div className="mt-10 max-w-md">
          <p className="text-xl">Nothing matches “{q || genre}”.</p>
          <p className="mt-2 text-haze">Try a shorter word, or clear the genre filter to search everything.</p>
          <button onClick={() => setParams({}, { replace: true })} className="mt-5 rounded-full border border-moon/40 px-5 py-2.5 font-semibold hover:border-moon">Clear filters</button>
        </div>
      )}
    </div>
  );
}
