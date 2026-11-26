import { useRef } from "react";
import { Link } from "react-router-dom";
import Card from "./Card";
import { still } from "../lib/data";

function Arrow({ dir, onClick }) {
  return (
    <button
      onClick={onClick}
      aria-label={dir < 0 ? "Scroll left" : "Scroll right"}
      className="hidden sm:grid h-9 w-9 place-items-center rounded-full border border-dusk text-haze hover:border-moon hover:text-moon transition-colors"
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
        <path d={dir < 0 ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
      </svg>
    </button>
  );
}

export default function Row({ row }) {
  const track = useRef(null);
  const scroll = (d) => track.current?.scrollBy({ left: d * track.current.clientWidth * 0.85, behavior: "smooth" });

  return (
    <section className="mb-14" aria-label={row.name}>
      <div className="mb-4 flex items-end justify-between px-4 sm:px-[4vw]">
        <h2 className="font-display text-[28px] font-bold leading-none tracking-wide">{row.name}</h2>
        <div className="flex gap-2">
          <Arrow dir={-1} onClick={() => scroll(-1)} />
          <Arrow dir={1} onClick={() => scroll(1)} />
        </div>
      </div>
      <div
        ref={track}
        className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-4 px-4 pb-2 pt-1 sm:scroll-px-[4vw] sm:px-[4vw]"
      >
        {row.top10
          ? row.items.map((t, i) => (
              <Link key={t.id} to={`/title/${t.id}`} className="group flex shrink-0 snap-start items-end rounded-lg" aria-label={`Number ${i + 1}: ${t.title}`}>
                <span className="numeral -mr-4 font-display text-[150px] font-black leading-[0.78] tracking-tighter sm:text-[180px]">{i + 1}</span>
                <span className="relative block aspect-[2/3] w-[120px] overflow-hidden rounded-lg ring-1 ring-dusk transition-shadow group-hover:ring-2 group-hover:ring-sodium sm:w-[140px]">
                  <img src={still(t, 300, 450)} alt="" loading="lazy" className="night-grade h-full w-full object-cover" />
                </span>
              </Link>
            ))
          : row.items.map((t) => <Card key={t.id} t={t} portraitMode={row.portrait} />)}
      </div>
    </section>
  );
}
