import { useEffect, useMemo, useState } from "react";
import PillButton from "../ui/PillButton";
import { openWhatsAppOrder, type OrderDraft } from "../../lib/whatsapp";

type Props = {
  open: boolean;
  onClose: () => void;

  mealName: string;
  priceMAD: number;

  toPhone?: string; // default set below
};

const DEFAULT_PHONE = "212628436082";

export default function OrderModal({
  open,
  onClose,
  mealName,
  priceMAD,
  toPhone = DEFAULT_PHONE,
}: Props) {
  const [quantity, setQuantity] = useState(1);
  const [draft, setDraft] = useState<OrderDraft>({
    fullName: "",
    phoneNumber: "",
    address: "",
    notes: "",
  });

  const total = useMemo(() => priceMAD * quantity, [priceMAD, quantity]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!open) return null;

  const canSubmit =
    draft.fullName.trim().length >= 3 &&
    draft.phoneNumber.trim().length >= 8 &&
    draft.address.trim().length >= 6 &&
    quantity >= 1;

  function submit() {
    if (!canSubmit) return;

    openWhatsAppOrder({
      toPhone,
      mealName,
      priceMAD,
      quantity,
      customer: draft,
    });

    onClose();
  }

  return (
    <div className="fixed inset-0 z-[100]">
      {/* backdrop */}
      <button
        onClick={onClose}
        className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"
        aria-label="Close"
      />

      {/* modal */}
      <div className="absolute left-1/2 top-1/2 w-[92vw] max-w-xl -translate-x-1/2 -translate-y-1/2">
        <div className="card-glass relative overflow-hidden rounded-3xl p-6 ring-1 ring-black/10 shadow-[0_35px_120px_rgba(0,0,0,.25)]">
          {/* glow */}
          <div className="pointer-events-none absolute -left-16 -top-16 h-52 w-52 rounded-full bg-green-300/25 blur-3xl" />
          <div className="pointer-events-none absolute -right-16 -bottom-16 h-52 w-52 rounded-full bg-orange-300/25 blur-3xl" />

          <div className="relative">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-zinc-600">
                  Order via WhatsApp
                </p>
                <h2 className="mt-1 text-xl font-black tracking-tight">
                  {mealName}
                </h2>
                <p className="mt-1 text-sm text-zinc-600">
                  {priceMAD} MAD • Total:{" "}
                  <span className="font-extrabold text-zinc-900">
                    {total} MAD
                  </span>
                </p>
              </div>

              <button
                onClick={onClose}
                className="rounded-2xl bg-white/70 px-3 py-2 text-sm ring-1 ring-black/5 hover:bg-white transition"
              >
                ✕
              </button>
            </div>

            {/* qty */}
            <div className="mt-5 flex items-center justify-between rounded-2xl bg-white/55 p-4 ring-1 ring-black/5">
              <div>
                <div className="text-xs font-semibold text-zinc-600">
                  Quantity
                </div>
                <div className="text-sm font-extrabold">Choose amount</div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="h-10 w-10 rounded-full bg-white/70 ring-1 ring-black/5 hover:bg-white transition"
                >
                  −
                </button>
                <div className="min-w-10 text-center text-sm font-black">
                  {quantity}
                </div>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="h-10 w-10 rounded-full bg-white/70 ring-1 ring-black/5 hover:bg-white transition"
                >
                  +
                </button>
              </div>
            </div>

            {/* form */}
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <Field
                label="Full name"
                placeholder="e.g. Youssef El Amrani"
                value={draft.fullName}
                onChange={(v) => setDraft((d) => ({ ...d, fullName: v }))}
              />
              <Field
                label="Phone number"
                placeholder="e.g. 06xxxxxxxx"
                value={draft.phoneNumber}
                onChange={(v) => setDraft((d) => ({ ...d, phoneNumber: v }))}
              />

              <div className="sm:col-span-2">
                <Field
                  label="Address"
                  placeholder="City, neighborhood, street, building..."
                  value={draft.address}
                  onChange={(v) => setDraft((d) => ({ ...d, address: v }))}
                />
              </div>

              <div className="sm:col-span-2">
                <label className="text-[11px] font-semibold text-zinc-600">
                  Notes (optional)
                </label>
                <textarea
                  value={draft.notes}
                  onChange={(e) =>
                    setDraft((d) => ({ ...d, notes: e.target.value }))
                  }
                  placeholder="Any details? time, spice level, etc."
                  className="mt-1 min-h-[90px] w-full resize-none rounded-2xl bg-white/70 px-4 py-3 text-sm ring-1 ring-black/5 outline-none focus:ring-2 focus:ring-orange-400/40"
                />
              </div>
            </div>

            {/* actions */}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="text-xs text-zinc-600">
                Sends an order message to WhatsApp:{" "}
                <span className="font-semibold text-zinc-900">
                  +212628436082
                </span>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={onClose}
                  className="rounded-full bg-white/70 px-5 py-2.5 text-sm font-semibold ring-1 ring-black/5 hover:bg-white transition"
                >
                  Cancel
                </button>

                <PillButton
                  onClick={submit}
                  disabled={!canSubmit}
                  className={!canSubmit ? "opacity-50 pointer-events-none" : ""}
                >
                  Send on WhatsApp
                </PillButton>
              </div>
            </div>
          </div>
        </div>

        <p className="mt-3 text-center text-[11px] text-white/70">
          Tip: You can make this multilingual (FR/Darija) later.
        </p>
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="text-[11px] font-semibold text-zinc-600">{label}</label>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="mt-1 w-full rounded-2xl bg-white/70 px-4 py-3 text-sm ring-1 ring-black/5 outline-none focus:ring-2 focus:ring-orange-400/40"
      />
    </div>
  );
}
