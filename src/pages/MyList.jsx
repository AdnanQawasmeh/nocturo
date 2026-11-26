import { Link } from "react-router-dom";
import { byId } from "../lib/data";
import { useStore } from "../lib/store";
import Card from "../components/Card";
import { Mark } from "../components/Brand";

export default function MyList() {
  const { myList, profile } = useStore();
  const items = myList.map((id) => byId[id]).filter(Boolean);

  return (
    <div className="px-4 pb-20 pt-28 sm:px-[4vw]">
      <h1 className="font-display text-6xl font-black uppercase">My List</h1>
      {items.length ? (
        <>
          <p className="mt-3 text-haze">{items.length} saved for {profile?.name}</p>
          <div className="mt-8 grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {items.map((t) => <Card key={t.id} t={t} className="!w-full" />)}
          </div>
        </>
      ) : (
        <div className="mt-16 flex max-w-md flex-col items-start">
          <Mark size={56} moon="#232A58" play="#8E95BD" />
          <p className="mt-6 text-2xl">Your list is empty.</p>
          <p className="mt-2 text-haze">Press + on any title to save it here for later tonight.</p>
          <Link to="/" className="mt-6 rounded-full bg-sodium px-6 py-3 font-semibold text-night">Browse titles</Link>
        </div>
      )}
    </div>
  );
}
