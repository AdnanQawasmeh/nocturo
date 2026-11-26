import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ROWS, TONIGHT, still } from "../lib/data";
import Row from "../components/Row";
import { Meta, ListButton } from "../components/Card";

const SLOT = 12000; // ms each title holds the screen
const reducedMotion = () => typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

// The hero is tonight's late programme: a schedule of showtimes that drives the big screen.
function Tonight() {
  const [i, setI] = useState(0);
  const [muted, setMuted] = useState(true);
  const [paused, setPaused] = useState(false);
  const vid = useRef(null);
  const now = TONIGHT[i];
  const t = now.title;

  useEffect(() => {
    if (paused || reducedMotion()) return;
    const id = setTimeout(() => setI((x) => (x + 1) % TONIGHT.length), SLOT);
    return () => clearTimeout(id);
  }, [i, paused]);

  useEffect(() => {
    const v = vid.current;
    if (!v) return;
    v.muted = muted;
    v.play().catch(() => {});
  }, [i, muted]);

  return (
    <section className="relative min-h-[640px] h-[92svh] overflow-hidden" aria-label="Tonight on NOCTURO">
      <video
        key={t.id}
        ref={vid}
        src={t.video}
        poster={still(t, 1280, 720)}
        autoPlay
        muted
        loop
        playsInline
        className={`absolute inset-0 h-full w-full object-cover animate-[rise_1s_ease-out_both] ${t.letterbox ? "scale-[1.36]" : ""}`}
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,#0C0F26_0%,rgba(12,15,38,.75)_38%,rgba(12,15,38,.15)_70%,rgba(12,15,38,.55)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-night to-transparent" />

      <div className="relative z-10 mx-auto flex h-full flex-col justify-end gap-10 px-4 pb-16 sm:px-[4vw] lg:flex-row lg:items-end lg:justify-between lg:pb-24">
        {/* Feature */}
        <div key={t.id} className="max-w-xl rise">
          <p className="mb-3 text-[15px] text-sodium">
            Showing at {now.time}
            {t.original && <span className="text-haze"> — a NOCTURO original</span>}
          </p>
          <h1 className="font-display text-[clamp(64px,10vw,148px)] font-black uppercase leading-[0.82] tracking-[-0.01em]">
            {t.title}
          </h1>
          <Meta t={t} className="mt-5" />
          <p className="mt-4 max-w-[52ch] text-[17px] leading-relaxed text-moon/85">{t.desc}</p>
          <div className="mt-7 flex items-center gap-3">
            <Link to={`/watch/${t.id}`} className="inline-flex items-center gap-2.5 rounded-full bg-sodium px-7 py-3.5 font-semibold text-night transition-transform hover:scale-[1.03] active:scale-[.98]">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l12-7.5z" /></svg>
              Play
            </Link>
            <Link to={`/title/${t.id}`} className="rounded-full border border-moon/40 bg-night/40 px-6 py-3.5 font-semibold backdrop-blur hover:border-moon transition-colors">
              Details
            </Link>
            <ListButton t={t} className="h-12 w-12" />
            <button
              onClick={() => setMuted((m) => !m)}
              aria-label={muted ? "Turn sound on" : "Turn sound off"}
              className="ml-1 grid h-12 w-12 place-items-center rounded-full border border-moon/40 bg-night/40 hover:border-moon transition-colors"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor" />
                {muted ? <path d="M17 9l4 6M21 9l-4 6" /> : <path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" />}
              </svg>
            </button>
          </div>
        </div>

        {/* Schedule */}
        <div
          className="w-full lg:w-[340px]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
        >
          <h2 className="mb-3 font-display text-2xl font-bold tracking-wide">Tonight</h2>
          <ol className="divide-y divide-moon/10 border-y border-moon/10">
            {TONIGHT.map((s, idx) => {
              const active = idx === i;
              return (
                <li key={s.title.id} className="relative">
                  <button
                    onClick={() => setI(idx)}
                    aria-current={active ? "true" : undefined}
                    className={`flex w-full items-baseline gap-4 py-3 text-left transition-colors ${active ? "text-moon" : "text-haze hover:text-moon"}`}
                  >
                    <span className={`w-[68px] shrink-0 tabular-nums text-sm ${active ? "text-sodium" : ""}`}>{s.time}</span>
                    <span className="font-display text-xl font-bold leading-none tracking-wide">{s.title.title}</span>
                  </button>
                  {active && (
                    <span
                      key={`${i}-${paused}`}
                      className={`absolute -bottom-px left-0 h-0.5 w-full bg-sodium ${paused ? "" : "progress"}`}
                      style={{ "--dur": `${SLOT}ms`, transform: paused ? "scaleX(1)" : undefined, opacity: paused ? 0.5 : 1 }}
                    />
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Tonight />
      <div className="relative z-10 -mt-4 pb-10">
        {ROWS.map((r) => <Row key={r.name} row={r} />)}
      </div>
    </>
  );
}
