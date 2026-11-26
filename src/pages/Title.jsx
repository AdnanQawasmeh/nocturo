import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { byId, similarTo, still } from "../lib/data";
import Card, { Meta, ListButton } from "../components/Card";
import NotFound from "./NotFound";

export default function Title() {
  const { id } = useParams();
  const t = byId[id];
  useEffect(() => { window.scrollTo(0, 0); }, [id]);
  if (!t) return <NotFound />;

  return (
    <article>
      <div className="relative h-[78svh] min-h-[520px] overflow-hidden">
        <video key={t.id} src={t.video} poster={still(t, 1280, 720)} autoPlay muted loop playsInline className={`absolute inset-0 h-full w-full object-cover ${t.letterbox ? "scale-[1.36]" : ""}`} />
        <div className="absolute inset-0 bg-gradient-to-t from-night via-night/40 to-night/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-night/80 to-transparent" />
        <div className="relative z-10 flex h-full flex-col justify-end px-4 pb-12 sm:px-[4vw]">
          <Link to="/" className="mb-auto mt-24 inline-flex w-fit items-center gap-2 text-sm text-haze hover:text-moon">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
            Back to Home
          </Link>
          <h1 className="rise font-display text-[clamp(60px,11vw,160px)] font-black uppercase leading-[0.82]">{t.title}</h1>
          <Meta t={t} className="mt-5" />
          <div className="mt-7 flex items-center gap-3">
            <Link to={`/watch/${t.id}`} className="inline-flex items-center gap-2.5 rounded-full bg-sodium px-8 py-3.5 font-semibold text-night transition-transform hover:scale-[1.03]">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l12-7.5z" /></svg>
              Play
            </Link>
            <ListButton t={t} className="h-12 w-12" />
          </div>
        </div>
      </div>

      <div className="grid gap-10 px-4 pb-16 sm:px-[4vw] lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <p className="max-w-[60ch] text-xl leading-relaxed text-moon/90">{t.desc}</p>
        <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 self-start text-[15px]">
          <dt className="text-haze">Director</dt><dd>{t.director}</dd>
          <dt className="text-haze">Cast</dt><dd>{t.cast.join(", ")}</dd>
          <dt className="text-haze">Genres</dt>
          <dd className="flex flex-wrap gap-2">
            {t.genres.map((g) => (
              <Link key={g} to={`/search?genre=${encodeURIComponent(g)}`} className="rounded-full border border-dusk px-3 py-0.5 text-sm hover:border-sodium hover:text-sodium">{g}</Link>
            ))}
          </dd>
          <dt className="text-haze">Audio</dt><dd>English, Arabic, French</dd>
          <dt className="text-haze">Subtitles</dt><dd>English, Arabic, Hebrew</dd>
        </dl>
      </div>

      <section className="px-4 pb-20 sm:px-[4vw]">
        <h2 className="mb-5 font-display text-[28px] font-bold tracking-wide">More like {t.title}</h2>
        <div className="grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {similarTo(t, 8).map((s) => <Card key={s.id} t={s} className="!w-full" />)}
        </div>
      </section>
    </article>
  );
}
