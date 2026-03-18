const links = [
  { name: "Instagram", url: "https://instagram.com/example", icon: "📸" },
  { name: "TikTok", url: "https://tiktok.com/@example", icon: "🎵" },
  { name: "YouTube", url: "https://youtube.com/@example", icon: "▶️" },
  { name: "Facebook", url: "https://facebook.com/example", icon: "👍" },
];

export default function SocialPromo() {
  return (
    <section className="mt-20">
      <div className="card-glass relative overflow-hidden rounded-3xl p-10 shadow-[0_22px_80px_rgba(0,0,0,.10)] ring-1 ring-black/5">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-green-300/20 blur-3xl" />
          <div className="absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-orange-300/20 blur-3xl" />
        </div>

        <div className="relative grid items-center gap-10 md:grid-cols-2">
          <div>
            <h3 className="text-3xl font-black tracking-tight">
              Follow MZ-delice — daily fresh drops ✨
            </h3>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-zinc-600">
              New dishes, behind-the-scenes, Ramadan specials. Follow us and
              order fast on WhatsApp.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              {links.slice(0, 2).map((x) => (
                <a
                  key={x.name}
                  href={x.url}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full bg-zinc-900 px-5 py-3 text-sm font-semibold text-white hover:bg-zinc-800 transition"
                >
                  {x.name}
                </a>
              ))}
            </div>
          </div>

          {/* right "social cards" mock (same vibe as phone mock) */}
          <div className="relative mx-auto w-full max-w-sm">
            <div className="float-slow relative rounded-[34px] bg-white/70 p-5 ring-1 ring-black/10 shadow-[0_35px_120px_rgba(0,0,0,.16)]">
              <div className="rounded-[26px] bg-white/70 p-4 ring-1 ring-black/5">
                <div className="text-xs font-extrabold">
                  <span className="text-orange-500">MZ</span>-delice • Social
                </div>

                <div className="mt-4 grid gap-3">
                  {links.map((x) => (
                    <a
                      key={x.name}
                      href={x.url}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between rounded-2xl bg-white/75 px-4 py-3 text-sm ring-1 ring-black/5 hover:bg-white transition"
                    >
                      <span className="flex items-center gap-3">
                        <span className="grid h-9 w-9 place-items-center rounded-xl bg-orange-500/15 ring-1 ring-orange-600/10">
                          {x.icon}
                        </span>
                        <span className="font-semibold">{x.name}</span>
                      </span>
                      <span className="text-zinc-500">→</span>
                    </a>
                  ))}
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
