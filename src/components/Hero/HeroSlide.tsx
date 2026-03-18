import { useMemo, useState } from "react";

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
import tajineBrkouk from "../../assets/food/tajine_brkouk.jpg";

type Slide = {
  titleTop: string;
  titleBottom?: string; // Made optional to fit HeroScene structure
  subtitle: string;
  cta?: string;
};

type Props = {
  slide: Slide;
};

export default function HeroSlide({ slide }: Props) {
  // 1. The Food Array (All images)
  const foodCycle = useMemo(
    () => [
      pizza,
      atay,
      bastila,
      beghrir,
      cake,
      chebakia,
      djajFrit,
      harira,
      kefta,
      kouskous,
      msemen,
      rfissa,
      sello,
      tajineBrkouk,
    ],
    [],
  );

  const [currentIndex, setCurrentIndex] = useState(0);

  // 2. The Logic: This function runs automatically every time the CSS animation completes one loop (360deg)
  const handleAnimationLoop = () => {
    setCurrentIndex((prev) => (prev + 1) % foodCycle.length);
  };

  // 3. Calculate Images
  const len = foodCycle.length;
  const centerImg = foodCycle[currentIndex];
  const leftImg = foodCycle[(currentIndex - 1 + len) % len];
  const rightImg = foodCycle[(currentIndex + 1) % len];

  return (
    <section className="relative min-h-[85vh] overflow-hidden bg-[#0B4CCB] font-sans">
      {/* --- Background Texture --- */}
      <div className="pointer-events-none absolute inset-0 opacity-25 mix-blend-soft-light">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,.35),transparent_45%),radial-gradient(circle_at_80%_30%,rgba(255,255,255,.18),transparent_50%),radial-gradient(circle_at_40%_90%,rgba(255,255,255,.20),transparent_45%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(0,0,0,.18),transparent_40%,rgba(0,0,0,.12))]" />
      </div>

      {/* --- Decorative Corners --- */}
      <div className="pointer-events-none absolute -bottom-28 -left-28 h-[380px] w-[380px] rounded-[90px] bg-[#F4F0DC]" />
      <div className="pointer-events-none absolute -bottom-28 -right-28 h-[380px] w-[380px] rounded-[90px] bg-[#F4F0DC]" />

      {/* --- Main Content --- */}
      <div className="relative mx-auto flex h-full min-h-screen w-full max-w-7xl flex-col px-6 pt-28">
        {/* Text Section */}
        <div className="text-center text-white">
          <h1 className="mx-auto max-w-5xl font-display text-[48px] font-black leading-[0.9] tracking-tight sm:text-[72px] md:text-[86px]">
            {slide.titleTop}
            {slide.titleBottom && (
              <span className="block">{slide.titleBottom}</span>
            )}
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-sm text-white/75 sm:text-base">
            {slide.subtitle}
          </p>

          <div className="mt-7 flex justify-center">
            <button className="rounded-full bg-[#F4F0DC] px-7 py-3 text-xs font-extrabold tracking-wider text-[#0B4CCB] shadow-[0_14px_40px_rgba(0,0,0,.22)] ring-1 ring-black/10 hover:scale-[1.03] active:scale-[0.99] transition">
              {slide.cta || "ORDER NOW"}
            </button>
          </div>
        </div>

        {/* --- Rotating Food Section --- */}
        <div className="relative mx-auto mt-12 flex w-full flex-1 items-end justify-center pb-24">
          {/* Left Food (Static) */}
          <div className="absolute left-4 bottom-28 hidden opacity-80 transition-all duration-500 md:block md:left-10 lg:left-24">
            <div className="h-[180px] w-[180px] overflow-hidden rounded-full bg-white shadow-[0_20px_55px_rgba(0,0,0,.28)] ring-[10px] ring-white/35 sm:h-[210px] sm:w-[210px]">
              <img
                src={leftImg}
                alt="Previous Dish"
                className="h-full w-full object-cover blur-[2px]"
              />
            </div>
          </div>

          {/* CENTER ROTATING FOOD */}
          <div className="relative z-10 mb-6">
            <div
              // We attach the animation event listener here
              onAnimationIteration={handleAnimationLoop}
              className="h-[320px] w-[320px] overflow-hidden rounded-full bg-white shadow-[0_28px_75px_rgba(0,0,0,.35)] ring-[12px] ring-white/40 sm:h-[380px] sm:w-[380px]"
              style={{
                // 6s duration, linear timing for smooth rotation
                animation: "spin-plate 6s linear infinite",
              }}
            >
              <img
                src={centerImg}
                alt="Rotating Dish"
                className="h-full w-full object-cover"
              />
            </div>

            {/* Wooden Board Effect Behind */}
            <div className="pointer-events-none absolute -left-16 top-20 -z-10 h-36 w-36 rotate-12 rounded-[40px] bg-[#E7C9A6]/70 shadow-[0_24px_60px_rgba(0,0,0,.20)]" />
          </div>

          {/* Right Food (Static) */}
          <div className="absolute right-4 bottom-28 hidden opacity-80 transition-all duration-500 md:block md:right-10 lg:right-24">
            <div className="h-[180px] w-[180px] overflow-hidden rounded-full bg-white shadow-[0_20px_55px_rgba(0,0,0,.28)] ring-[10px] ring-white/35 sm:h-[210px] sm:w-[210px]">
              <img
                src={rightImg}
                alt="Next Dish"
                className="h-full w-full object-cover blur-[2px]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* --- Styles for Animation --- */}
      <style>{`
        @keyframes spin-plate {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
}
