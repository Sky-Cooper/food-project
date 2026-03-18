import pizza from "../../assets/food/pizza.png";

export default function NewDish() {
  return (
    <section className="mt-20">
      <div className="grid items-center gap-10 md:grid-cols-2">
        <div className="relative">
          <div className="float-slow mx-auto aspect-square w-[320px] overflow-hidden rounded-full bg-white shadow-[0_28px_90px_rgba(0,0,0,.14)] ring-1 ring-black/5">
            <img src={pizza} alt="New dish" className="h-full w-full object-cover" />
          </div>
          <div className="absolute -left-2 bottom-6 rounded-full bg-orange-500 px-5 py-4 text-xl font-black text-white shadow-[0_18px_50px_rgba(255,120,60,.30)]">
            15$
          </div>
        </div>

        <div>
          <h3 className="text-4xl font-black tracking-tight">New Our Dish</h3>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-zinc-600">
            A modern Moroccan twist: comfort food that feels premium, perfect for Ramadan nights
            and family gatherings.
          </p>

          <button className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/70 px-5 py-2.5 text-sm font-semibold ring-1 ring-black/5 hover:bg-white">
            Check <span className="text-zinc-500">→</span>
          </button>
        </div>
      </div>
    </section>
  );
}
