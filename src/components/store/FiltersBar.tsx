type Tag = "" | "best" | "new" | "seasonal" | "spicy" | "veg" | "popular";

export default function FiltersBar(props: {
  query: string;
  setQuery: (v: string) => void;
  sort: "reco" | "price-asc" | "price-desc" | "rating";
  setSort: (v: "reco" | "price-asc" | "price-desc" | "rating") => void;
  maxPrice: number;
  setMaxPrice: (v: number) => void;
  tag: Tag;
  setTag: (v: Tag) => void;
}) {
  const { query, setQuery, sort, setSort, maxPrice, setMaxPrice, tag, setTag } =
    props;

  return (
    <div className="mt-7 grid gap-4 rounded-2xl bg-white/50 p-4 ring-1 ring-black/5 md:grid-cols-4">
      <div className="md:col-span-2">
        <label className="text-[11px] font-semibold text-zinc-600">
          Search
        </label>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by name…"
          className="mt-1 w-full rounded-xl bg-white/70 px-4 py-3 text-sm ring-1 ring-black/5 outline-none focus:ring-2 focus:ring-orange-400/40"
        />
      </div>

      <div>
        <label className="text-[11px] font-semibold text-zinc-600">Sort</label>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as any)}
          className="mt-1 w-full rounded-xl bg-white/70 px-4 py-3 text-sm ring-1 ring-black/5 outline-none focus:ring-2 focus:ring-orange-400/40"
        >
          <option value="reco">Recommended</option>
          <option value="rating">Highest rating</option>
          <option value="price-asc">Price: low → high</option>
          <option value="price-desc">Price: high → low</option>
        </select>
      </div>

      <div>
        <label className="text-[11px] font-semibold text-zinc-600">
          Max price: {maxPrice} MAD
        </label>
        <input
          type="range"
          min={30}
          max={400}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="mt-3 w-full"
        />
      </div>

      <div className="md:col-span-4">
        <label className="text-[11px] font-semibold text-zinc-600">Tags</label>
        <div className="mt-2 flex flex-wrap gap-2">
          {(
            ["", "best", "new", "seasonal", "popular", "veg", "spicy"] as Tag[]
          ).map((t) => (
            <button
              key={t || "all"}
              onClick={() => setTag(t)}
              className={[
                "rounded-full px-3 py-1.5 text-xs font-semibold ring-1 transition",
                t === tag
                  ? "bg-orange-500 text-white ring-orange-500"
                  : "bg-white/70 text-zinc-700 ring-black/5 hover:bg-white",
              ].join(" ")}
            >
              {t ? t : "All"}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
