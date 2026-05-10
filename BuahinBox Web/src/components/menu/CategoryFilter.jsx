import React from "react";
import { Button } from "@/components/ui/button";

const categories = [
  { value: "all", label: "All" },
  { value: "fruit_platter", label: "Fruit Platter" },
  { value: "fruit_skewer", label: "Fruit Skewer" },
  { value: "fruit_cup", label: "Fruit Cup" },
  { value: "artisanal", label: "Artisanal" },
];

export default function CategoryFilter({ active, onChange }) {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((category) => (
        <Button
          key={category.value}
          variant={active === category.value ? "default" : "outline"}
          onClick={() => onChange(category.value)}
          className="rounded-xl"
        >
          {category.label}
        </Button>
      ))}
    </div>
  );
}