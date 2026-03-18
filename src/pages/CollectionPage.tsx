import { useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { collections, foods, type Food } from "../data/mock";
import FoodGrid from "../components/store/FoodGrid";
import FiltersBar from "../components/store/FiltersBar";
import OrderModal from "../components/order/OrderModal";

export default function CollectionPage() {
  const { slug } = useParams();
  const collection = collections.find((c) => c.slug === slug);

  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<
    "reco" | "price-asc" | "price-desc" | "rating"
  >("reco");
  const [maxPrice, setMaxPrice] = useState(300);
  const [tag, setTag] = useState<
    "" | "best" | "new" | "seasonal" | "spicy" | "veg" | "popular"
  >("");

  // ✅ selected food for the modal
  const [selected, setSelected] = useState<Food | null>(null);

  const list = useMemo(() => {
    let out = foods.filter((f) => f.collectionSlug === slug);

    if (query.trim()) {
      const q = query.toLowerCase();
      out = out.filter((f) => f.name.toLowerCase().includes(q));
    }
    if (tag) out = out.filter((f) => f.tags.includes(tag));
    out = out.filter((f) => f.price <= maxPrice);

    if (sort === "price-asc") out = [...out].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") out = [...out].sort((a, b) => b.price - a.price);
    if (sort === "rating") out = [...out].sort((a, b) => b.rating - a.rating);

    return out;
  }, [slug, query, sort, maxPrice, tag]);

  if (!collection) {
    return (
      <div className="mt-10 card-glass rounded-3xl p-10 ring-1 ring-black/5">
        <h1 className="text-2xl font-black">Collection not found</h1>
        <p className="mt-2 text-sm text-zinc-600">Try going back to Home.</p>
      </div>
    );
  }

  return (
    <section className="mt-10">
      <div className="card-glass rounded-3xl p-8 ring-1 ring-black/5 shadow-[0_18px_70px_rgba(0,0,0,.10)]">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold text-zinc-600">
              {collection.coverEmoji} Collection
            </p>
            <h1 className="text-3xl font-black tracking-tight">
              {collection.name}
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-zinc-600">
              {collection.description}
            </p>
          </div>

          <div className="text-xs text-zinc-600">
            Showing{" "}
            <span className="font-bold text-zinc-900">{list.length}</span> items
          </div>
        </div>

        <FiltersBar
          query={query}
          setQuery={setQuery}
          sort={sort}
          setSort={setSort}
          maxPrice={maxPrice}
          setMaxPrice={setMaxPrice}
          tag={tag}
          setTag={setTag}
        />

        <div className="mt-8">
          {/* ✅ open modal when user clicks + */}
          <FoodGrid items={list} onOrder={(food) => setSelected(food)} />
        </div>
      </div>

      {/* ✅ WhatsApp order modal */}
      <OrderModal
        open={!!selected}
        onClose={() => setSelected(null)}
        mealName={selected?.name ?? ""}
        priceMAD={selected?.price ?? 0}
        toPhone="212628436082"
      />
    </section>
  );
}
