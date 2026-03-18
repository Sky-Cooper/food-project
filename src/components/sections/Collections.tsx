import { Link } from "react-router-dom";
import SectionTitle from "../ui/SectionTitle";
import { collections } from "../../data/mock";

export default function Collections() {
  return (
    <section className="mt-16">
      <SectionTitle
        title="Collections"
        subtitle="Pick a category and explore the best dishes."
      />

      <div className="mt-10 grid gap-5 sm:grid-cols-2 md:grid-cols-4">
        {collections.map((c) => (
          <Link
            key={c.id}
            to={`/collection/${c.slug}`}
            className="group card-glass rounded-3xl p-6 ring-1 ring-black/5 shadow-[0_18px_60px_rgba(0,0,0,.08)] transition hover:-translate-y-1"
          >
            <div className="flex items-start justify-between">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white/70 ring-1 ring-black/5">
                <span className="text-xl">{c.coverEmoji}</span>
              </div>
              <span className="text-xs text-zinc-500 group-hover:text-zinc-700">
                View →
              </span>
            </div>

            <h3 className="mt-4 text-sm font-extrabold">{c.name}</h3>
            <p className="mt-2 text-xs leading-relaxed text-zinc-600">
              {c.description}
            </p>

            <div className="mt-5 h-1.5 w-14 rounded-full bg-orange-500/30 group-hover:bg-orange-500/50 transition" />
          </Link>
        ))}
      </div>
    </section>
  );
}
