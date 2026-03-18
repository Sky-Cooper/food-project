import { useEffect, useMemo, useState } from "react";
import PillButton from "../ui/PillButton";

// --- Food Imports ---
import atay from "../../assets/food/atay.jpg";
import bastila from "../../assets/food/bastila.jpg";
import beghrir from "../../assets/food/beghrir.jpg";
import cake from "../../assets/food/cake.png";
import chebakia from "../../assets/food/chebakia.jpg";
import djajFrit from "../../assets/food/djajFrit.jpg";
import harira from "../../assets/food/harira.jpg";
import kefta from "../../assets/food/kefta.jpg";
import kouskous from "../../assets/food/kouskous.jpg";
import msemen from "../../assets/food/msemen.jpg";
import pizza from "../../assets/food/pizza.png";
import rfissa from "../../assets/food/rfissa.jpg";
import sello from "../../assets/food/sello.jpg";
import tajineBrkouk from "../../assets/food/tajine brkouk.jpg";

function Stat({ k, v }: { k: string; v: string }) {
  return (
    <div className="rounded-2xl bg-white/60 px-4 py-3 ring-1 ring-black/5 shadow-[0_14px_45px_rgba(0,0,0,.08)] backdrop-blur-sm">
      <div className="text-xs text-zinc-600">{k}</div>
      <div className="text-sm font-extrabold">{v}</div>
    </div>
  );
}

export default function Hero() {
  const foodImages = useMemo(
    () => [
      pizza,
      tajineBrkouk,
      bastila,
      rfissa,
      kouskous,
      cake,
      chebakia,
      atay,
      beghrir,
      djajFrit,
      harira,
      kefta,
      msemen,
      sello,
    ],
    [],
  );

  const [index, setIndex] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      // 1. Start Exit Animation (Slide Down & Fade Out)
      setIsExiting(true);

      // 2. Wait for exit animation to finish (500ms), then swap image
      setTimeout(() => {
        setIndex((prev) => (prev + 1) % foodImages.length);
        setIsExiting(false); // Trigger Enter Animation (Slide In from Top)
      }, 500);
    }, 4000); // Change every 4 seconds

    return () => clearInterval(interval);
  }, [foodImages.length]);

  return (
    <section className="pt-10 md:pt-14 relative overflow-visible">
      <div className="grid items-center gap-12 md:grid-cols-2">
        {/* Left Content */}
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-2 text-xs font-semibold ring-1 ring-black/5 backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
            Fresh • Homemade • Moroccan touch
          </div>

          <h1 className="mt-5 text-4xl font-black tracking-tight sm:text-5xl text-brand-ink">
            Your Food Is <br /> Waiting For You
          </h1>

          <p className="mt-4 max-w-md text-sm leading-relaxed text-zinc-600">
            <span className="font-semibold text-zinc-800">MZ-delice</span> by{" "}
            <span className="font-semibold text-zinc-800">Zineb el Bahja</span>{" "}
            &{" "}
            <span className="font-semibold text-zinc-800">Maryam el Bahja</span>
            . Premium homemade meals — perfect for Ramadan nights and family
            gatherings.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <PillButton>Explore Menu</PillButton>
            <PillButton variant="soft">Book a Table</PillButton>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Stat k="Delivery" v="30–45 min" />
            <Stat k="Rating" v="4.9 / 5" />
            <Stat k="Special" v="Ramadan packs" />
          </div>
        </div>

        {/* Right Content */}
        <div className="relative">
          {/* Ambient Background Blobs */}
          <div className="absolute -left-8 top-10 h-24 w-24 rounded-full bg-green-300/25 blur-2xl" />
          <div className="absolute -right-8 top-20 h-32 w-32 rounded-full bg-orange-300/20 blur-2xl" />
          <div className="absolute right-8 -bottom-4 h-24 w-24 rounded-full bg-blue-300/15 blur-2xl" />

          {/* Ring Glows */}
          <div className="spin-slow absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/45 opacity-70" />
          <div className="spin-slow absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/25 opacity-50" />

          {/* --- THE ANIMATED PLATE --- */}
          <div className="float-slow mx-auto aspect-square w-[290px] sm:w-[380px]">
            <div className="relative h-full w-full overflow-hidden rounded-full bg-white shadow-[0_30px_95px_rgba(0,0,0,.16)] ring-1 ring-black/5">
              {/* This inner div handles the SLIDE animation independently of the spin */}
              <div
                className={`h-full w-full transition-all duration-500 ease-in-out ${
                  isExiting
                    ? "translate-y-[120%] opacity-0 scale-90" // Exit: Slide DOWN and fade out
                    : "translate-y-0 opacity-100 scale-100" // Enter: Slide to center
                }`}
              >
                {/* This image handles the SPIN animation */}
                <img
                  src={foodImages[index]}
                  alt="Dish"
                  className="h-full w-full object-cover"
                  style={{ animation: "spin-plate 60s linear infinite" }}
                />
              </div>

              {/* Glass Reflection Overlay */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent rounded-full" />
            </div>
          </div>

          {/* Decor Elements */}
          <div className="float-med absolute left-8 top-10 h-12 w-12 rounded-2xl bg-white/70 ring-1 ring-black/5 shadow-[0_14px_45px_rgba(0,0,0,.10)] backdrop-blur-sm flex items-center justify-center text-lg">
            🌿
          </div>
          <div className="float-slow absolute right-10 top-14 h-10 w-10 rounded-2xl bg-white/65 ring-1 ring-black/5 shadow-[0_14px_45px_rgba(0,0,0,.10)] backdrop-blur-sm flex items-center justify-center text-sm">
            🍋
          </div>
          <div className="float-med absolute right-3 bottom-10 h-14 w-14 rounded-3xl bg-orange-400/20 ring-1 ring-orange-700/10 backdrop-blur-md" />

          <div className="absolute left-1/2 -bottom-2 -translate-x-1/2 rounded-full bg-white/70 px-4 py-2 text-xs font-semibold ring-1 ring-black/5 shadow-[0_18px_60px_rgba(0,0,0,.10)] backdrop-blur-md whitespace-nowrap">
            ✨ Crafted with love — MZ-delice
          </div>
        </div>
      </div>

      <style>{`
        @keyframes spin-plate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
}
