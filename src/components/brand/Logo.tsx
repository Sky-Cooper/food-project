import logoPng from "../../assets/logo/Logo.png";

export default function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-3 select-none">
      <div className="h-10 w-10 overflow-hidden rounded-2xl bg-white/70 ring-1 ring-black/5 shadow-[0_18px_50px_rgba(0,0,0,.08)] grid place-items-center">
        <img
          src={logoPng}
          alt="MZ-delice logo"
          className="h-8 w-8 object-contain"
        />
      </div>

      <div className={compact ? "hidden sm:block" : ""}>
        <div className="text-base font-extrabold tracking-tight">
          <span className="text-orange-500">MZ</span>-delice
        </div>
        <div className="text-[11px] text-zinc-600 -mt-0.5">
          by Zineb & Maryam
        </div>
      </div>
    </div>
  );
}
