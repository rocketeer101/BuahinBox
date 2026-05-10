import React, { useState } from "react";
import { apiFetch } from "@/lib/client";
import { useQuery } from "@tanstack/react-query";

import ProductCard from "../components/menu/ProductCard";
import CategoryFilter from "../components/menu/CategoryFilter";

import { Skeleton } from "@/components/ui/skeleton";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function Menu() {
  const params = new URLSearchParams(window.location.search);
  const initialCategory = params.get("category") || "all";

  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [sortBy, setSortBy] = useState("default");

  const { data: products = [], isLoading } = useQuery({
    queryKey: ["products"],
    queryFn: () => apiFetch("/products"),
  });

  const filteredProducts =
    activeCategory === "all"
      ? products
      : products.filter((product) => product.category === activeCategory);

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    const priceA = Number(a.price || 0);
    const priceB = Number(b.price || 0);

    if (sortBy === "price_low_high") {
      return priceA - priceB;
    }

    if (sortBy === "price_high_low") {
      return priceB - priceA;
    }

    if (sortBy === "name_az") {
      return a.name.localeCompare(b.name);
    }

    if (sortBy === "name_za") {
      return b.name.localeCompare(a.name);
    }

    return 0;
  });

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-10">
          <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-2">
            Our Menu
          </h1>

          <p className="text-muted-foreground">
            Browse and customize your perfect fruit platter.
          </p>
        </div>

        <div className="mb-8 space-y-4">
          <CategoryFilter
            active={activeCategory}
            onChange={setActiveCategory}
          />

          <div className="max-w-xs">
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="rounded-xl">
                <SelectValue placeholder="Sort products" />
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="default">Default</SelectItem>
                <SelectItem value="price_low_high">
                  Price: Low to High
                </SelectItem>
                <SelectItem value="price_high_low">
                  Price: High to Low
                </SelectItem>
                <SelectItem value="name_az">Name: A to Z</SelectItem>
                <SelectItem value="name_za">Name: Z to A</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array(6)
              .fill(0)
              .map((_, index) => (
                <div
                  key={index}
                  className="rounded-2xl border border-border overflow-hidden"
                >
                  <Skeleton className="aspect-[4/3]" />

                  <div className="p-5 space-y-3">
                    <Skeleton className="h-5 w-3/4" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-10 w-1/2" />
                  </div>
                </div>
              ))}
          </div>
        ) : sortedProducts.length === 0 ? (
          <div className="text-center py-20">
            <span className="text-5xl mb-4 block">🍊</span>

            <h3 className="font-semibold text-foreground text-lg">
              No products found
            </h3>

            <p className="text-muted-foreground text-sm mt-1">
              Try a different category or check back later.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}