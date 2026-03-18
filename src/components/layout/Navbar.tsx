import { useState } from "react";
import Logo from "../brand/Logo";
import { useI18n } from "../../i18n/i18n";
import { scrollToId } from "../../lib/scroll";
import CartDrawer from "../cart/CartDrawer";
import { useCart } from "../store/cartStore";

export default function Navbar() {
  const { t, lang, setLang } = useI18n();
  const [cartOpen, setCartOpen] = useState(false);
  const { items } = useCart();

  return (
    <header className="sticky top-0 z-50">
      <div className="mx-auto max-w-6xl px-6 pt-6">
        <div className="card-glass relative overflow-hidden rounded-2xl px-5 py-4 shadow-[0_18px_70px_rgba(0,0,0,.10)] ring-1 ring-black/5">
          <div className="absolute inset-0 opacity-60 pointer-events-none">
            <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-green-300/25 blur-2xl" />
            <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-orange-300/20 blur-2xl" />
          </div>

          <div className="relative flex items-center justify-between gap-4">
            <button onClick={() => scrollToId("home")} className="text-left">
              <Logo />
            </button>

            <nav className="hidden items-center gap-8 md:flex">
              <button
                onClick={() => scrollToId("home")}
                className="text-sm font-semibold text-zinc-700 hover:text-zinc-900 transition"
              >
                {t("home")}
              </button>
              <button
                onClick={() => scrollToId("menu")}
                className="text-sm font-semibold text-zinc-700 hover:text-zinc-900 transition"
              >
                {t("menu")}
              </button>
              <button
                onClick={() => scrollToId("about")}
                className="text-sm font-semibold text-zinc-700 hover:text-zinc-900 transition"
              >
                {t("about")}
              </button>
              <button
                onClick={() => scrollToId("contact")}
                className="text-sm font-semibold text-zinc-700 hover:text-zinc-900 transition"
              >
                {t("contact")}
              </button>
            </nav>

            <div className="flex items-center gap-3">
              {/* language toggle */}
              <button
                onClick={() => setLang(lang === "en" ? "ar" : "en")}
                className="rounded-full bg-white/70 px-3 py-2 text-xs font-semibold ring-1 ring-black/5 hover:bg-white transition"
                title="Language"
              >
                {lang === "en" ? "AR" : "EN"}
              </button>

              {/* cart */}
              <button
                onClick={() => setCartOpen(true)}
                className="relative rounded-full bg-white/70 px-3 py-2 text-sm ring-1 ring-black/5 hover:bg-white transition"
                title={t("cart")}
              >
                🛒
                {items.length > 0 ? (
                  <span className="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-orange-500 text-[11px] font-bold text-white">
                    {items.length}
                  </span>
                ) : null}
              </button>

              {/* order */}
              <button
                onClick={() => scrollToId("menu")}
                className="rounded-full bg-orange-500 px-4 py-2 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(255,120,60,.28)] hover:bg-orange-600 transition"
              >
                {t("orderNow")}
              </button>
            </div>
          </div>
        </div>
      </div>

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={items}
      />
    </header>
  );
}
