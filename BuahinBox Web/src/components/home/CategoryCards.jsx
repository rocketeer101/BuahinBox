import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const categories = [
  {
    title: "Fruit Platter",
    description: "Fresh mixed fruit platters for sharing.",
    image: "/products/evergreen.jpg",
    link: "/menu?category=fruit_platter",
  },
  {
    title: "Fruit Skewer",
    description: "Fun and easy-to-eat fruit skewers.",
    image: "/products/fruit-skewer.jpg",
    link: "/menu?category=fruit_skewer",
  },
  {
    title: "Fruit Cup",
    description: "Freshly cut fruits in convenient servings.",
    image: "/products/fruit-cup.jpg",
    link: "/menu?category=fruit_cup",
  },
  {
    title: "Artisanal",
    description: "Beautiful fruit boxes for special occasions.",
    image: "/products/puspawarna.jpg",
    link: "/menu?category=artisanal",
  },
];

export default function CategoryCards() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Shop by Category
          </h2>

          <p className="text-muted-foreground max-w-md mx-auto">
            Choose from our fresh and beautifully prepared fruit selections.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((category) => (
            <Link
              key={category.title}
              to={category.link}
              className="group rounded-2xl overflow-hidden bg-card border border-border hover:shadow-lg transition-all duration-300"
            >
              <div className="aspect-[4/3] overflow-hidden bg-muted">
                <img
                  src={category.image}
                  alt={category.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              <div className="p-5">
                <h3 className="font-display text-xl font-bold text-foreground mb-2">
                  {category.title}
                </h3>

                <p className="text-sm text-muted-foreground mb-4">
                  {category.description}
                </p>

                <div className="flex items-center gap-2 text-primary font-medium text-sm">
                  Browse
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}