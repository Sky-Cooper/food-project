export default function SectionTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="text-center">
      <h2 className="text-4xl font-black tracking-tight">{title}</h2>
      {subtitle ? <p className="mx-auto mt-2 max-w-xl text-sm text-zinc-600">{subtitle}</p> : null}
    </div>
  );
}
