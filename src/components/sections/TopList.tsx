import SectionTitle from "../ui/SectionTitle";
import foodGroup from "../../assets/food/foodGroup-removebg-preview.png";
import cake from "../../assets/food/cake.png";

const items = [
  { title: "Garden Salad", price: "10$", rating: "8.9", img: foodGroup },
  { title: "Chicken Salad", price: "18$", rating: "9.2", img: cake },
  { title: "Salmon Fillet", price: "14$", rating: "7.8", img: foodGroup },
];

export default function TopList() {
  return (
    <section className="mt-16">
      <SectionTitle title="Top List" subtitle="All our best plates in one delicious snap" />

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {items.map((x) => (
          <div
            key={x.title}
            className="card-glass rounded-3xl p-6 shadow-[0_18px_60px_rgba(0,0,0,.08)] ring-1 ring-black/5 transition hover:-translate-y-1"
          >
            <div className="mx-auto -mt-12 h-28 w-28 overflow-hidden rounded-full bg-white shadow-[0_16px_50px_rgba(0,0,0,.12)] ring-1 ring-black/5">
              <img src={x.img} alt={x.title} className="h-full w-full object-cover" />
            </div>

            <div className="mt-5 flex items-center justify-between">
              <div className="text-sm font-bold">{x.title}</div>
              <div className="text-xs text-zinc-600">⭐ {x.rating}</div>
            </div>

            <p className="mt-2 text-xs leading-relaxed text-zinc-600">
              Handmade, fresh ingredients, and a clean modern Moroccan touch.
            </p>

            <div className="mt-5 flex items-center justify-between">
              <div className="text-sm font-black">{x.price}</div>
              <button className="h-9 w-9 rounded-full bg-orange-500 text-white shadow-[0_12px_30px_rgba(255,120,60,.30)]">
                +
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
