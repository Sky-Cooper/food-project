import type { Food } from "../../data/mock";
import { foodImages } from "../../data/images";
import { useI18n } from "../../i18n/i18n";

function TagPill({ t }: { t: string }) {
  return (
    <span className="rounded-full bg-white/70 px-2 py-1 text-[10px] font-semibold text-zinc-700 ring-1 ring-black/5">
      {t}
    </span>
  );
}

export default function FoodCard({
  item,
  onOrder,
}: {
  item: Food;
  onOrder?: (food: Food) => void;
}) {
  const { lang, dir } = useI18n();
  const img = foodImages[item.imageKey];

  // ✅ Correct place for translation logic
  const title = lang === "ar" ? item.nameAr : item.name;
  const desc = lang === "ar" ? item.shortAr : item.short;

  return (
    <div
      className={`group card-glass rounded-3xl p-6 ring-1 ring-black/5 shadow-[0_18px_60px_rgba(0,0,0,.08)] transition hover:-translate-y-1 ${
        dir === "rtl" ? "text-right" : "text-left"
      }`}
    >
      <div className="flex items-start justify-between">
        <div className="flex flex-wrap gap-1">
          {item.tags.slice(0, 3).map((t) => (
            <TagPill key={t} t={t} />
          ))}
        </div>
        <div className="text-xs text-zinc-600">⭐ {item.rating.toFixed(1)}</div>
      </div>

      <div className="mx-auto mt-5 h-28 w-28 overflow-hidden rounded-full bg-white shadow-[0_16px_50px_rgba(0,0,0,.12)] ring-1 ring-black/5">
        <img
          src={img}
          alt={title}
          className="h-full w-full object-cover transition group-hover:scale-[1.04]"
        />
      </div>

      <h3 className="mt-5 text-sm font-extrabold">{title}</h3>
      <p className="mt-2 text-xs leading-relaxed text-zinc-600">{desc}</p>

      <div className="mt-5 flex items-center justify-between">
        <div className="text-sm font-black">{item.price} MAD</div>
        <button
          onClick={() => onOrder?.(item)}
          className="h-10 w-10 rounded-full bg-orange-500 text-white shadow-[0_12px_30px_rgba(255,120,60,.30)] transition hover:bg-orange-600 active:scale-[0.98]"
          title="Order"
        >
          +
        </button>
      </div>
    </div>
  );
}
