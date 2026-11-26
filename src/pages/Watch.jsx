import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { byId, still } from "../lib/data";
import NotFound from "./NotFound";

const fmt = (s) => {
  if (!isFinite(s)) return "0:00";
  const m = Math.floor(s / 60), r = Math.floor(s % 60);
  return `${m}:${String(r).padStart(2, "0")}`;
};

export default function Watch() {
  const { id } = useParams();
  const t = byId[id];
  const nav = useNavigate();
  const v = useRef(null);
  const wrap = useRef(null);
  const hideTimer = useRef(0);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [time, setTime] = useState(0);
  const [dur, setDur] = useState(0);
  const [ui, setUi] = useState(true);

  const poke = useCallback(() => {
    setUi(true);
    clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => setUi(false), 2600);
  }, []);

  const toggle = useCallback(() => {
    const el = v.current;
    if (!el) return;
    el.paused ? el.play() : el.pause();
    poke();
  }, [poke]);

  useEffect(() => {
    const key = (e) => {
      if (e.key === " " || e.key === "k") { e.preventDefault(); toggle(); }
      if (e.key === "ArrowRight") { v.current.currentTime += 10; poke(); }
      if (e.key === "ArrowLeft") { v.current.currentTime -= 10; poke(); }
      if (e.key === "m") setMuted((m) => !m);
      if (e.key === "Escape" && !document.fullscreenElement) nav(-1);
    };
    addEventListener("keydown", key);
    poke();
    return () => { removeEventListener("keydown", key); clearTimeout(hideTimer.current); };
  }, [toggle, poke, nav]);

  if (!t) return <NotFound />;
  const pct = dur ? (time / dur) * 100 : 0;

  return (
    <div
      ref={wrap}
      onMouseMove={poke}
      className={`fixed inset-0 z-50 bg-black ${ui ? "" : "cursor-none"}`}
    >
      <video
        ref={v}
        src={t.video}
        poster={still(t, 1280, 720)}
        autoPlay
        muted={muted}
        playsInline
        onClick={toggle}
        onPlay={() => setPlaying(true)}
        onPause={() => { setPlaying(false); setUi(true); }}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDur(e.currentTarget.duration)}
        className="h-full w-full object-contain"
      />

      <div className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${ui ? "opacity-100" : "opacity-0"}`}>
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/80 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black/90 to-transparent" />

        <button
          onClick={() => nav(-1)}
          className="pointer-events-auto absolute left-4 top-5 flex items-center gap-2 rounded-full px-3 py-2 text-moon hover:bg-white/10 sm:left-8"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
          Back
        </button>

        <div className="pointer-events-auto absolute inset-x-0 bottom-0 px-4 pb-6 sm:px-8">
          <input
            type="range"
            min="0"
            max={dur || 0}
            step="0.1"
            value={time}
            onChange={(e) => { v.current.currentTime = +e.target.value; poke(); }}
            aria-label="Seek"
            className="h-1.5 w-full cursor-pointer appearance-none rounded-full accent-sodium"
            style={{ background: `linear-gradient(90deg,#FFB347 ${pct}%,rgba(230,234,248,.25) ${pct}%)` }}
          />
          <div className="mt-4 flex items-center gap-5">
            <button onClick={toggle} aria-label={playing ? "Pause" : "Play"} className="grid h-11 w-11 place-items-center rounded-full bg-moon text-night">
              {playing ? (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 4h4v16H6zM14 4h4v16h-4z" /></svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l12-7.5z" /></svg>
              )}
            </button>
            <button onClick={() => { v.current.currentTime -= 10; poke(); }} className="text-sm text-haze hover:text-moon">−10 s</button>
            <button onClick={() => { v.current.currentTime += 10; poke(); }} className="text-sm text-haze hover:text-moon">+10 s</button>
            <button onClick={() => setMuted((m) => !m)} className="text-sm text-haze hover:text-moon">{muted ? "Sound off" : "Sound on"}</button>
            <span className="tabular-nums text-sm text-haze">{fmt(time)} / {fmt(dur)}</span>
            <p className="ml-auto hidden font-display text-2xl font-bold tracking-wide sm:block">{t.title}</p>
            <button
              onClick={() => (document.fullscreenElement ? document.exitFullscreen() : wrap.current.requestFullscreen?.())}
              aria-label="Full screen"
              className="text-haze hover:text-moon"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" /></svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
