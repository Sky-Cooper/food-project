import { useEffect } from "react";
import type { Food } from "../../data/mock";

export default function CartDrawer({
  open,
  onClose,
  items,
}: {
  open: boolean;
  onClose: () => void;
  items: { food: Food; qty: number }[];
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const total = items.reduce((sum, x) => sum + x.food.price * x.qty, 0);

  return (
    <div className="fixed inset-0 z-[120]">
      <button
        onClick={onClose}
        className="absolute inset-0 bg-black/35 backdrop-blur-[2px]"
        aria-label="Close cart"
      />
      <aside className="absolute right-0 top-0 h-full w-[92vw] max-w-md bg-white/70 backdrop-blur-xl ring-1 ring-black/10 shadow-[0_40px_140px_rgba(0,0,0,.35)]">
        <div className="p-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-black">Cart</h3>
            <button
              onClick={onClose}
              className="rounded-2xl bg-white/70 px-3 py-2 text-sm ring-1 ring-black/5 hover:bg-white"
            >
              ✕
            </button>
          </div>

          <div className="mt-5 grid gap-3">
            {items.length === 0 ? (
              <div className="rounded-2xl bg-white/60 p-4 ring-1 ring-black/5 text-sm text-zinc-600">
                Your cart is empty.
              </div>
            ) : (
              items.map((x) => (
                <div
                  key={x.food.id}
                  className="rounded-2xl bg-white/60 p-4 ring-1 ring-black/5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="truncate text-sm font-extrabold">
                        {x.food.name}
                      </div>
                      <div className="text-xs text-zinc-600">
                        {x.food.price} MAD × {x.qty}
                      </div>
                    </div>
                    <div className="text-sm font-black">
                      {x.food.price * x.qty} MAD
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="mt-6 rounded-2xl bg-white/60 p-4 ring-1 ring-black/5">
            <div className="flex items-center justify-between text-sm">
              <span className="text-zinc-600">Total</span>
              <span className="font-black">{total} MAD</span>
            </div>
            <button
              className="mt-3 w-full rounded-full bg-orange-500 px-5 py-3 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(255,120,60,.28)] hover:bg-orange-600 transition"
              onClick={onClose}
            >
              Continue shopping
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}
