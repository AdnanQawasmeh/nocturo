import { Logo, MoonAvatar } from "../components/Brand";
import { PROFILES, useStore } from "../lib/store";

export default function Profiles() {
  const { setProfileId } = useStore();
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-14 bg-[radial-gradient(ellipse_at_50%_0%,#232A58_0%,#0C0F26_65%)] px-4">
      <Logo size={34} className="text-[18px]" />
      <h1 className="font-display text-5xl font-bold tracking-wide sm:text-6xl">Who's watching?</h1>
      <ul className="flex flex-wrap justify-center gap-8 sm:gap-12">
        {PROFILES.map((p, i) => (
          <li key={p.id} className="rise" style={{ animationDelay: `${120 + i * 90}ms` }}>
            <button onClick={() => setProfileId(p.id)} className="group flex flex-col items-center gap-4 rounded-2xl p-2">
              <span className="grid h-28 w-28 place-items-center rounded-full bg-tide ring-1 ring-dusk transition-all group-hover:ring-2 group-hover:ring-sodium sm:h-36 sm:w-36">
                <MoonAvatar phase={p.phase} tint={p.tint} size={96} />
              </span>
              <span className="text-lg text-haze transition-colors group-hover:text-moon">{p.name}</span>
            </button>
          </li>
        ))}
      </ul>
      <p className="max-w-sm text-center text-sm text-haze">Each profile keeps its own list. Your phase of the moon is just for fun.</p>
    </div>
  );
}
