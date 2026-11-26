import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { still, portrait } from "../lib/data";
import { useStore } from "../lib/store";

export function Meta({ t, className = "" }) {
  return (
    <div className={`flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-haze ${className}`}>
      <span className="font-semibold text-signal">{t.match}% match</span>
      <span>{t.year}</span>
      <span className="rounded border border-haze/50 px-1.5 text-xs leading-5">{t.rating}</span>
      <span>{t.length}</span>
    </div>
  );
}

export function ListButton({ t, className = "" }) {
  const { inList, toggleList } = useStore();
  const on = inList(t.id);
  return (
    <button
      onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleList(t); }}
      aria-pressed={on}
      aria-label={on ? `Remove ${t.title} from My List` : `Add ${t.title} to My List`}
      className={`grid place-items-center rounded-full border transition-colors ${
        on ? "border-sodium bg-sodium text-night" : "border-moon/40 bg-night/60 text-moon hover:border-moon"
      } ${className}`}
    >
      {on ? (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
      ) : (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
      )}
    </button>
  );
}

// Landscape card: still on top, title + meta underneath. Hover (or focus) plays a muted preview.
export default function Card({ t, portraitMode = false, className = "" }) {
  const vid = useRef(null);
  const timer = useRef(0);
  const [playing, setPlaying] = useState(false);

  const start = () => {
    if (portraitMode) return;
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      const v = vid.current;
      if (!v) return;
      if (!v.src) v.src = t.video;
      v.currentTime = 3;
      v.play().then(() => setPlaying(true)).catch(() => {});
    }, 550);
  };
  const stop = () => {
    clearTimeout(timer.current);
    setPlaying(false);
    vid.current?.pause();
  };

  return (
    <Link
      to={`/title/${t.id}`}
      onMouseEnter={start}
      onMouseLeave={stop}
      onFocus={start}
      onBlur={stop}
      className={`group block shrink-0 snap-start rounded-lg outline-offset-4 ${portraitMode ? "w-[42vw] sm:w-[190px]" : "w-[72vw] sm:w-[300px]"} ${className}`}
    >
      <div
        className={`relative overflow-hidden rounded-lg bg-tide ring-1 ring-dusk transition-[box-shadow,ring-color] duration-300 group-hover:ring-2 group-hover:ring-sodium ${
          portraitMode ? "aspect-[2/3]" : "aspect-video"
        }`}
      >
        <img src={portraitMode ? portrait(t) : still(t)} alt="" loading="lazy" className="night-grade h-full w-full object-cover" />
        {!portraitMode && (
          <video
            ref={vid}
            muted
            loop
            playsInline
            preload="none"
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${t.letterbox ? "scale-[1.36]" : ""} ${playing ? "opacity-100" : "opacity-0"}`}
          />
        )}
        <ListButton t={t} className="absolute right-2.5 top-2.5 h-8 w-8 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100" />
        {portraitMode && (
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-night via-night/70 to-transparent p-3 pt-16">
            <p className="font-display text-2xl font-extrabold leading-none">{t.title}</p>
          </div>
        )}
      </div>
      {!portraitMode && (
        <div className="pt-3">
          <p className="font-semibold leading-tight">{t.title}</p>
          <p className="mt-1 text-sm text-haze">{t.genres.slice(0, 2).join(", ")}</p>
        </div>
      )}
    </Link>
  );
}
