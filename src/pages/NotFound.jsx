import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="flex min-h-[80svh] flex-col items-start justify-center px-4 pt-24 sm:px-[4vw]">
      <h1 className="font-display text-[clamp(80px,14vw,200px)] font-black uppercase leading-[0.8]">Lights out</h1>
      <p className="mt-6 max-w-md text-lg text-haze">This page doesn't exist. The link may be old, or the title has left the catalogue.</p>
      <Link to="/" className="mt-6 rounded-full bg-sodium px-6 py-3 font-semibold text-night">Go to Home</Link>
    </div>
  );
}
