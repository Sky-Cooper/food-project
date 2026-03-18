import cake from "../../assets/food/cake.png";
import pizza from "../../assets/food/pizza.png";
import foodGroup from "../../assets/food/foodGroup-removebg-preview.png";

function MiniCard({ img, title, price }: { img: string; title: string; price: string }) {
  return (
    <div className="rounded-2xl bg-white/65 p-3 ring-1 ring-black/5">
      <div className="flex items-center gap-3">
        <div className="h-12 w-12 overflow-hidden rounded-xl bg-white ring-1 ring-black/5">
          <img src={img} alt={title} className="h-full w-full object-cover" />
        </div>
        <div className="min-w-0">
          <div className="truncate text-xs font-bold">{title}</div>
          <div className="text-[11px] text-zinc-600">{price}</div>
        </div>
      </div>
    </div>
  );
}

export default function AppPromo() {
  return (
    <section className="mt-20">
      <div className="card-glass relative overflow-hidden rounded-3xl p-10 shadow-[0_22px_80px_rgba(0,0,0,.10)] ring-1 ring-black/5">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-green-300/20 blur-3xl" />
          <div className="absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-orange-300/20 blur-3xl" />
        </div>

        <div className="relative grid items-center gap-10 md:grid-cols-2">
          {/* Copy */}
          <div>
            <h3 className="text-3xl font-black tracking-tight">
              MZ-delice is available for Android & iOS
            </h3>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-zinc-600">
              Browse menus, order fast, and get Ramadan packs delivered. A clean experience designed
              for Moroccan clients.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <button className="rounded-full bg-zinc-900 px-5 py-3 text-sm font-semibold text-white">
                Get it on Google Play
              </button>
              <button className="rounded-full bg-zinc-900 px-5 py-3 text-sm font-semibold text-white">
                Download on App Store
              </button>
            </div>
          </div>

          {/* Phone mock */}
          <div className="relative mx-auto w-full max-w-sm">
            <div className="float-slow relative rounded-[40px] bg-white/70 p-4 ring-1 ring-black/10 shadow-[0_35px_120px_rgba(0,0,0,.16)]">
              <div className="rounded-[32px] bg-white overflow-hidden ring-1 ring-black/5">
                <div className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="text-xs font-extrabold">
                      <span className="text-orange-500">MZ</span>-delice
                    </div>
                    <div className="h-8 w-8 rounded-full bg-zinc-100 ring-1 ring-black/5" />
                  </div>

                  <div className="mt-4 rounded-2xl bg-orange-500/15 p-4 ring-1 ring-orange-600/10">
                    <div className="text-xs font-bold">Top List</div>
                    <div className="mt-2 text-[11px] text-zinc-600">
                      Best picks • updated daily
                    </div>
                  </div>

                  <div className="mt-4 grid gap-3">
                    <MiniCard img={pizza} title="Pizza Maison" price="18$" />
                    <MiniCard img={cake} title="Cakes & Desserts" price="14$" />
                    <MiniCard img={foodGroup} title="Ramadan Pack" price="25$" />
                  </div>
                </div>

                <div className="flex items-center justify-around border-t border-black/5 bg-white/70 py-3 text-xs text-zinc-600">
                  <span>🏠</span><span>🔎</span><span className="text-orange-500">🛍️</span><span>👤</span>
                </div>
              </div>
            </div>

            <div className="absolute -left-6 -top-6 h-16 w-16 rounded-full bg-green-400/20 blur-xl" />
            <div className="absolute -right-6 -bottom-6 h-16 w-16 rounded-full bg-orange-400/20 blur-xl" />
          </div>
        </div>
      </div>
    </section>
  );
}
