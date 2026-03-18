import SectionTitle from "../ui/SectionTitle";
import { foods } from "../../data/mock";
import FoodGrid from "../store/FoodGrid";

export default function Seasonal() {
  const seasonal = foods.filter((f) => f.tags.includes("seasonal")).slice(0, 6);

  return (
    <section className="mt-20">
      <SectionTitle
        title="Seasonal & Active"
        subtitle="Ramadan packs, dates, and seasonal specials."
      />
      <div className="mt-10">
        <FoodGrid items={seasonal} />
      </div>
    </section>
  );
}
