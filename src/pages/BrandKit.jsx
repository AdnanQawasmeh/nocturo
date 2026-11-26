import { useState } from "react";
import { Logo, Mark, MoonAvatar } from "../components/Brand";
import { Meta } from "../components/Card";
import { TITLES, portrait } from "../lib/data";

const COLORS = [
  { name: "Night", hex: "#0C0F26", role: "The base of every screen. Ink blue, never pure black.", text: "#E6EAF8" },
  { name: "Tide", hex: "#141936", role: "Surfaces: cards, menus, panels.", text: "#E6EAF8" },
  { name: "Dusk", hex: "#232A58", role: "Hairlines and raised states.", text: "#E6EAF8" },
  { name: "Moon", hex: "#E6EAF8", role: "Primary text and the crescent.", text: "#0C0F26" },
  { name: "Haze", hex: "#8E95BD", role: "Secondary text and quiet icons.", text: "#0C0F26" },
  { name: "Sodium", hex: "#FFB347", role: "The only accent. Play, focus, and what's on now.", text: "#0C0F26" },
  { name: "Signal", hex: "#79E2C0", role: "Match score, nothing else.", text: "#0C0F26" },
];

function Swatch({ c, big }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      onClick={() => { navigator.clipboard?.writeText(c.hex).catch(() => {}); setCopied(true); setTimeout(() => setCopied(false), 1400); }}
      className={`flex flex-col justify-between rounded-xl p-5 text-left ring-1 ring-dusk transition-transform hover:-translate-y-0.5 ${big ? "min-h-[220px] sm:col-span-2" : "min-h-[180px]"}`}
      style={{ background: c.hex, color: c.text }}
    >
      <span className="font-display text-3xl font-bold tracking-wide">{c.name}</span>
      <span>
        <span className="block font-semibold tabular-nums">{copied ? "Copied" : c.hex}</span>
        <span className="mt-1 block text-sm opacity-75">{c.role}</span>
      </span>
    </button>
  );
}

function Section({ title, intro, children }) {
  return (
    <section className="border-t border-dusk py-16">
      <div className="mb-10 grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
        <h2 className="font-display text-5xl font-black uppercase leading-none">{title}</h2>
        <p className="max-w-[60ch] text-lg leading-relaxed text-haze">{intro}</p>
      </div>
      {children}
    </section>
  );
}

export default function BrandKit() {
  return (
    <div className="mx-auto max-w-[1240px] px-4 pb-24 pt-32 sm:px-8">
      <header className="pb-16">
        <p className="text-sodium">Brand guidelines, version 2</p>
        <h1 className="mt-4 font-display text-[clamp(72px,13vw,190px)] font-black uppercase leading-[0.8]">Cinema<br />after dark</h1>
        <p className="mt-8 max-w-[56ch] text-xl leading-relaxed text-moon/85">
          NOCTURO is for the films you watch with the lights off. The look comes from a city at night:
          an ink-blue sky, cool moonlight on everything, and one warm streetlamp telling you where to go.
        </p>
      </header>

      <Section title="Mark" intro="A crescent moon holding a play button. The crescent is always Moon; the play button is always Sodium, so the one warm thing in the logo is the action.">
        <div className="grid gap-4 md:grid-cols-[2fr_1fr_1fr]">
          <div className="grid min-h-[260px] place-items-center rounded-xl bg-tide ring-1 ring-dusk"><Logo size={64} className="text-[30px]" /></div>
          <div className="grid min-h-[260px] place-items-center rounded-xl bg-moon"><Mark size={110} moon="#0C0F26" play="#FFB347" /></div>
          <div className="grid min-h-[260px] place-items-center rounded-xl bg-sodium"><Mark size={110} moon="#0C0F26" play="#FFB347" /></div>
        </div>
        <p className="mt-4 text-sm text-haze">On Night, on Moon, and as the app icon. Keep clear space equal to the height of the play triangle.</p>
      </Section>

      <Section title="Color" intro="Night, Tide and Dusk carry most of every screen. Sodium is used sparingly so it always means “act here”. Click a swatch to copy its hex.">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {COLORS.map((c, i) => <Swatch key={c.hex} c={c} big={i === 0 || i === 5} />)}
        </div>
      </Section>

      <Section title="Type" intro="Big Shoulders Display is tall and condensed, like the lettering on an old cinema marquee. It is for titles only. Instrument Sans does all the reading.">
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-xl bg-tide p-8 ring-1 ring-dusk">
            <p className="text-haze">Big Shoulders Display, 700 to 900</p>
            <p className="mt-4 font-display text-[140px] font-black uppercase leading-[0.8]">Aa Rr</p>
          </div>
          <div className="rounded-xl bg-tide p-8 ring-1 ring-dusk">
            <p className="text-haze">Instrument Sans, 400 to 700</p>
            <p className="mt-4 text-[120px] font-semibold leading-[0.9]">Aa Rr</p>
          </div>
        </div>
        <dl className="mt-10 divide-y divide-dusk border-y border-dusk">
          {[
            ["Hero title, 148 px", <span className="font-display text-7xl font-black uppercase leading-none sm:text-8xl">Hollow Tide</span>],
            ["Row title, 28 px", <span className="font-display text-[28px] font-bold tracking-wide">Keep you up past midnight</span>],
            ["Body, 17 px", <span className="text-[17px]">Every spring tide, the sea returns something it took decades ago.</span>],
            ["Meta, 14 px", <Meta t={TITLES[12]} />],
          ].map(([k, v]) => (
            <div key={k} className="grid items-center gap-2 py-5 sm:grid-cols-[180px_1fr]">
              <dt className="text-sm text-haze">{k}</dt><dd>{v}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section title="Moons" intro="Profiles are moon phases instead of faces. They are quick to tell apart, they never need a photo, and they belong to the night.">
        <div className="flex flex-wrap gap-6">
          {[0.08, 0.25, 0.42, 0.6, 0.8, 1].map((p, i) => (
            <div key={p} className="grid h-24 w-24 place-items-center rounded-full bg-tide ring-1 ring-dusk">
              <MoonAvatar phase={p} tint={["#8E95BD", "#E6EAF8", "#FFB347", "#E6EAF8", "#79E2C0", "#E6EAF8"][i]} size={68} />
            </div>
          ))}
        </div>
      </Section>

      <Section title="Controls" intro="Play is the only filled Sodium button on a screen. Secondary actions are outlined in Moon. Focus is always a Sodium ring.">
        <div className="flex flex-wrap items-center gap-3 rounded-xl bg-tide p-8 ring-1 ring-dusk">
          <span className="inline-flex items-center gap-2.5 rounded-full bg-sodium px-7 py-3.5 font-semibold text-night">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l12-7.5z" /></svg>Play
          </span>
          <span className="rounded-full border border-moon/40 px-6 py-3.5 font-semibold">Details</span>
          <span className="rounded-full border border-dusk px-3.5 py-1.5 text-sm text-haze">Thriller</span>
          <span className="rounded-full bg-sodium px-3.5 py-1.5 text-sm font-semibold text-night">Mystery</span>
          <span className="text-sm font-semibold text-signal">96% match</span>
        </div>
      </Section>

      <Section title="Posters" intro="Full-bleed image, a Night fade from the bottom, and the title in Big Shoulders. No badges, no taglines on the art.">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {TITLES.slice(12, 16).map((t) => (
            <div key={t.id} className="relative aspect-[2/3] overflow-hidden rounded-xl ring-1 ring-dusk">
              <img src={portrait(t)} alt="" className="night-grade h-full w-full object-cover" loading="lazy" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-night via-night/70 to-transparent p-4 pt-24">
                <p className="font-display text-3xl font-black uppercase leading-[0.85]">{t.title}</p>
                <p className="mt-2 text-sm text-haze">{t.genres[0]}, {t.year}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Voice" intro="Like a friend who knows what you should watch tonight. Short sentences, plain verbs, no hype.">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl bg-tide p-7 ring-1 ring-dusk">
            <p className="text-sm text-signal">We write</p>
            <ul className="mt-3 space-y-2 text-lg"><li>Play</li><li>Added Night Drive to My List</li><li>Your list is empty. Press + on any title to save it.</li></ul>
          </div>
          <div className="rounded-xl bg-tide p-7 ring-1 ring-dusk">
            <p className="text-sm text-[#ff8a7a]">We don't write</p>
            <ul className="mt-3 space-y-2 text-lg text-haze line-through decoration-haze/50"><li>Start your journey</li><li>Success!</li><li>Oops! Nothing to see here 😢</li></ul>
          </div>
        </div>
      </Section>
    </div>
  );
}
