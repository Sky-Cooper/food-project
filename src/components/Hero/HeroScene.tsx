type Slide = {
  titleTop: string;
  subtitle: string;
  cta: string;
};

type Props = {
  slide: Slide;
  images: {
    left: string;
    center: string;
    right: string;
  };
};

export default function HeroScene({ slide, images }: Props) {
  return (
    <>
      {/* texture */}
      <div className="pointer-events-none absolute inset-0 opacity-25 mix-blend-soft-light">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,.35),transparent_45%),radial-gradient(circle_at_80%_30%,rgba(255,255,255,.18),transparent_50%),radial-gradient(circle_at_40%_90%,rgba(255,255,255,.20),transparent_45%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(0,0,0,.18),transparent_40%,rgba(0,0,0,.12))]" />
      </div>

      {/* cream corners like screenshot */}
      <div className="pointer-events-none absolute -bottom-28 -left-28 h-[380px] w-[380px] rounded-[90px] bg-[#F4F0DC]" />
      <div className="pointer-events-none absolute -bottom-28 -right-28 h-[380px] w-[380px] rounded-[90px] bg-[#F4F0DC]" />

      {/* subtle rounded blocks (top left/right) */}
      <div className="pointer-events-none absolute left-0 top-28 h-52 w-64 rounded-r-[60px] bg-white/10" />
      <div className="pointer-events-none absolute right-0 top-28 h-52 w-64 rounded-l-[60px] bg-white/10" />

      <div className="relative mx-auto flex min-h-screen w-full max-w-7xl flex-col px-6 pt-28">
        {/* Headline */}
        <div className="text-center text-white">
          <h1 className="mx-auto max-w-5xl font-display text-[48px] font-black leading-[0.9] tracking-tight sm:text-[72px] md:text-[86px]">
            {slide.titleTop}
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-sm text-white/75 sm:text-base">
            {slide.subtitle}
          </p>

          <div className="mt-7 flex justify-center">
            <button className="rounded-full bg-[#F4F0DC] px-7 py-3 text-xs font-extrabold tracking-wider text-[#0B4CCB] shadow-[0_14px_40px_rgba(0,0,0,.22)] ring-1 ring-black/10 hover:scale-[1.03] active:scale-[0.99] transition">
              {slide.cta}
            </button>
          </div>
        </div>

        {/* Food row (floating) */}
        <div className="relative mx-auto mt-12 flex w-full flex-1 items-end justify-center pb-24">
          {/* Left food */}
          <div className="absolute left-4 bottom-28 sm:left-10 md:left-24">
            <div className="hero-float-1 h-[180px] w-[180px] overflow-hidden rounded-full bg-white shadow-[0_20px_55px_rgba(0,0,0,.28)] ring-[10px] ring-white/35 sm:h-[210px] sm:w-[210px]">
              <img
                src={images.left}
                alt="Food left"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Center pizza */}
          <div className="relative z-10 mb-6">
            <div className="hero-float-2 h-[320px] w-[320px] overflow-hidden rounded-full bg-white shadow-[0_28px_75px_rgba(0,0,0,.35)] ring-[12px] ring-white/40 sm:h-[380px] sm:w-[380px]">
              <img
                src={images.center}
                alt="Pizza"
                className="h-full w-full object-cover"
              />
            </div>

            {/* wooden board-ish behind */}
            <div className="pointer-events-none absolute -left-16 top-20 -z-10 h-36 w-36 rotate-12 rounded-[40px] bg-[#E7C9A6]/70 shadow-[0_24px_60px_rgba(0,0,0,.20)]" />
          </div>

          {/* Right food */}
          <div className="absolute right-4 bottom-28 sm:right-10 md:right-24">
            <div className="hero-float-3 h-[180px] w-[180px] overflow-hidden rounded-full bg-white shadow-[0_20px_55px_rgba(0,0,0,.28)] ring-[10px] ring-white/35 sm:h-[210px] sm:w-[210px]">
              <img
                src={images.right}
                alt="Dessert right"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
