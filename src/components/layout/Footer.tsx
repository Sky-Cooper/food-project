import Logo from "../brand/Logo";

const socials = [
  { name: "Instagram", url: "https://instagram.com/example" },
  { name: "TikTok", url: "https://tiktok.com/@example" },
  { name: "YouTube", url: "https://youtube.com/@example" },
  { name: "Facebook", url: "https://facebook.com/example" },
];

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-black/5">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="card-glass rounded-3xl p-8 ring-1 ring-black/5 shadow-[0_22px_80px_rgba(0,0,0,.10)]">
          <div className="grid gap-10 md:grid-cols-4">
            <div className="md:col-span-2">
              <Logo />
              <p className="mt-3 max-w-md text-sm text-zinc-600">
                Homemade premium meals crafted by{" "}
                <span className="font-semibold text-zinc-900">
                  Zineb el Bahja
                </span>{" "}
                &{" "}
                <span className="font-semibold text-zinc-900">
                  Maryam el Bahja
                </span>
                . Built as a gift — designed to impress.
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {socials.map((s) => (
                  <a
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full bg-white/70 px-4 py-2 text-xs font-semibold ring-1 ring-black/5 hover:bg-white transition"
                  >
                    {s.name}
                  </a>
                ))}
              </div>
            </div>

            <div className="grid gap-2 text-sm">
              <div className="text-xs font-extrabold text-zinc-900">Shop</div>
              <a className="text-zinc-600 hover:text-zinc-900" href="#">
                Collections
              </a>
              <a className="text-zinc-600 hover:text-zinc-900" href="#">
                Top food
              </a>
              <a className="text-zinc-600 hover:text-zinc-900" href="#">
                Seasonal
              </a>
              <a className="text-zinc-600 hover:text-zinc-900" href="#">
                About
              </a>
            </div>

            <div className="grid gap-2 text-sm">
              <div className="text-xs font-extrabold text-zinc-900">
                Contact
              </div>
              <div className="text-zinc-600">Email: mzdelice@example.com</div>
              <div className="text-zinc-600">City: Casablanca, Morocco</div>
              <div className="text-zinc-600">Hours: 10:00 → 23:00</div>

              <div className="mt-3 rounded-2xl bg-white/60 p-4 ring-1 ring-black/5">
                <div className="text-xs font-bold">Tip</div>
                <div className="mt-1 text-xs text-zinc-600">
                  Replace these links later with your real Instagram/TikTok
                  pages.
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-2 border-t border-black/5 pt-6 text-xs text-zinc-500 md:flex-row md:items-center md:justify-between">
            <div>
              © {new Date().getFullYear()} MZ-delice — All rights reserved.
            </div>
            <div>Made with love ✨</div>
          </div>
        </div>
      </div>
    </footer>
  );
}
