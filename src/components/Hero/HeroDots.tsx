type Props = {
  total: number;
  active: number;
  onSelect: (i: number) => void;
};

export default function HeroDots({ total, active, onSelect }: Props) {
  return (
    <div className="absolute bottom-8 left-1/2 z-50 flex -translate-x-1/2 items-center justify-center gap-2">
      {Array.from({ length: total }).map((_, i) => (
        <button
          key={i}
          onClick={() => onSelect(i)}
          aria-label={`Go to slide ${i + 1}`}
          className={[
            "h-2.5 rounded-full transition-all",
            i === active ? "w-10 bg-white" : "w-2.5 bg-white/45 hover:bg-white/75",
          ].join(" ")}
        />
      ))}
    </div>
  );
}
