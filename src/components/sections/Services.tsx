import SectionTitle from "../ui/SectionTitle";

const services = [
  { title: "Online Booking", icon: "📱" },
  { title: "Catering Service", icon: "🍽️" },
  { title: "Membership", icon: "⭐" },
  { title: "Delivery Service", icon: "🚚" },
];

export default function Services() {
  return (
    <section className="mt-20">
      <SectionTitle title="Our Services" />
      <div className="mt-10 grid gap-4 sm:grid-cols-2 md:grid-cols-4">
        {services.map((s) => (
          <div key={s.title} className="card-glass rounded-2xl p-6 text-center ring-1 ring-black/5">
            <div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-white/70 ring-1 ring-black/5">
              {s.icon}
            </div>
            <div className="mt-3 text-sm font-bold">{s.title}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
