import SectionTitle from "../ui/SectionTitle";
import { foods } from "../../data/mock";
import FoodGrid from "../store/FoodGrid";

export default function TopPicks() {
  const top = foods.filter((f) => f.tags.includes("best")).slice(0, 6);

  return (
    <section className="mt-16">
      <SectionTitle
        title="Top Food"
        subtitle="Customer favorites — premium picks of the week."
      />
      <div className="mt-10">
        <FoodGrid items={top} />
      </div>
    </section>
  );
}
