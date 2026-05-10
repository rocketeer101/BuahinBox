import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const categoryLabels = {
  fruit_platter: "Fruit Platter",
  fruit_skewer: "Fruit Skewer",
  fruit_cup: "Fruit Cup",
  artisanal: "Artisanal",
};

const fallbackImages = {
  fruit_platter: "/products/evergreen.jpg",
  fruit_skewer: "/products/fruit-skewer.jpg",
  fruit_cup: "/products/fruit-cup.jpg",
  artisanal: "/products/puspawarna.jpg",
};

export default function ProductCard({ product }) {
  const price = Number(product.price || 0);

  const image =
    product.image_url ||
    fallbackImages[product.category] ||
    fallbackImages.fruit_platter;

  return (
    <div className="rounded-2xl overflow-hidden bg-card border border-border hover:shadow-lg transition-all duration-300">
      <div className="aspect-[4/3] overflow-hidden bg-muted">
        <img
          src={image}
          alt={product.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
      </div>

      <div className="p-5">
        <Badge className="mb-3 bg-primary/10 text-primary border-0">
          {categoryLabels[product.category] || product.category}
        </Badge>

        <h3 className="font-display text-xl font-bold text-foreground mb-2">
          {product.name}
        </h3>

        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
          {product.description || "Freshly prepared fruit selection."}
        </p>

        <div className="flex items-center justify-between">
          <p className="text-xl font-bold text-primary">
            RM {price.toFixed(2)}
          </p>

          <Link to={`/menu/${product.id}`}>
            <Button className="rounded-xl bg-primary hover:bg-primary/90">
              Customize
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}