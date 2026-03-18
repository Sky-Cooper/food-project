const links = ["Home", "Branches", "About", "Gallery"];

export default function Navbar() {
  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6">
        <div className="text-white">
          <span className="font-display text-2xl italic tracking-wide drop-shadow-sm">
            Restaurant
          </span>
        </div>

        <nav className="hidden items-center gap-10 md:flex">
          {links.map((l) => (
            <a
              key={l}
              href="#"
              className="text-sm font-semibold text-white/90 hover:text-white transition"
            >
              {l}
            </a>
          ))}
        </nav>

        <button className="md:hidden rounded-xl bg-white/10 px-3 py-2 text-sm text-white ring-1 ring-white/20">
          Menu
        </button>
      </div>
    </header>
  );
}
