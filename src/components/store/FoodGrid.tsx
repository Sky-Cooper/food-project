import type { Food } from "../../data/mock";
import FoodCard from "./FoodCard";

export default function FoodGrid({
  items,
  onOrder,
}: {
  items: Food[];
  onOrder?: (food: Food) => void;
}) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((x) => (
        <FoodCard key={x.id} item={x} onOrder={onOrder} />
      ))}
    </div>
  );
}
