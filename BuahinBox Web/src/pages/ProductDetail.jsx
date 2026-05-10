import React, { useState } from "react";
import { apiFetch } from "@/lib/client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

import {
  ArrowLeft,
  ShoppingCart,
  Minus,
  Plus,
} from "lucide-react";

import { toast } from "sonner";

import FruitSelector from "../components/menu/FruitSelector";

const categoryLabels = {
  fruit_platter: "Fruit Platter",
  fruit_skewer: "Fruit Skewer",
  fruit_cup: "Fruit Cut",
  artisanal: "Artisanal",
};

const placeholderImages = {
  fruit_platter: "/products/platter-classic.jpg",
  fruit_skewer: "/products/skewer.jpg",
  fruit_cup: "/products/fruit-cut.jpg",
  artisanal: "/products/artisanal.jpg",
};

export default function ProductDetail() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const productId = window.location.pathname.split("/").pop();

  const [selectedPremium, setSelectedPremium] = useState([]);
  const [selectedStandard, setSelectedStandard] = useState([]);
  const [quantity, setQuantity] = useState(1);

  const { data: products = [], isLoading: productsLoading } = useQuery({
    queryKey: ["products"],
    queryFn: () => apiFetch("/products"),
  });

  const { data: fruits = [], isLoading: fruitsLoading } = useQuery({
    queryKey: ["fruits"],
    queryFn: () => apiFetch("/fruits"),
  });

  const product = products.find(
    (p) => String(p.id) === String(productId)
  );

  const premiumFruits = fruits.filter(
    (fruit) => fruit.type === "premium"
  );

  const standardFruits = fruits.filter(
    (fruit) => fruit.type === "standard"
  );

  const addToCartMutation = useMutation({
    mutationFn: (data) =>
      apiFetch("/cart", {
        method: "POST",
        body: JSON.stringify(data),
      }),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["cartItems"],
      });

      toast.success("Added to cart!");

      navigate("/cart");
    },

    onError: () => {
      toast.error("Failed to add item to cart");
    },
  });

  const togglePremium = (fruitName) => {
    setSelectedPremium((prev) =>
      prev.includes(fruitName)
        ? prev.filter((name) => name !== fruitName)
        : [...prev, fruitName]
    );
  };

  const toggleStandard = (fruitName) => {
    setSelectedStandard((prev) =>
      prev.includes(fruitName)
        ? prev.filter((name) => name !== fruitName)
        : [...prev, fruitName]
    );
  };

  const handleAddToCart = () => {
    if (!product) return;

    if (
      selectedPremium.length !== Number(product.premium_limit || 0)
    ) {
      toast.error(
        `Please select exactly ${product.premium_limit} premium fruit(s).`
      );
      return;
    }

    if (
      selectedStandard.length !== Number(product.standard_limit || 0)
    ) {
      toast.error(
        `Please select exactly ${product.standard_limit} standard fruit(s).`
      );
      return;
    }

    addToCartMutation.mutate({
      product_id: product.id,
      product_name: product.name,
      product_price: Number(product.price || 0),
      quantity,
      selected_premium_fruits: selectedPremium,
      selected_standard_fruits: selectedStandard,
    });
  };

  const isLoading = productsLoading || fruitsLoading;

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-10 space-y-6">
        <Skeleton className="h-8 w-32" />
        <Skeleton className="aspect-[16/9] rounded-2xl" />
        <Skeleton className="h-10 w-3/4" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <span className="text-5xl mb-4 block">🍋</span>

        <h2 className="font-bold text-xl mb-2">
          Product not found
        </h2>

        <Button
          variant="outline"
          onClick={() => navigate("/menu")}
        >
          Back to Menu
        </Button>
      </div>
    );
  }

  const image =
    product.image_url ||
    placeholderImages[product.category] ||
    placeholderImages.fruit_platter;

  const price = Number(product.price || 0);

  const premiumLimit = Number(product.premium_limit || 0);
  const standardLimit = Number(product.standard_limit || 0);

  const isValid =
    selectedPremium.length === premiumLimit &&
    selectedStandard.length === standardLimit;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Button
        variant="ghost"
        className="mb-6 gap-2 text-muted-foreground"
        onClick={() => navigate("/menu")}
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Menu
      </Button>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="rounded-2xl overflow-hidden border border-border">
          <img
            src={image}
            alt={product.name}
            className="w-full aspect-[4/3] object-cover"
          />
        </div>

        <div>
          <Badge className="mb-3 bg-primary/10 text-primary border-0">
            {categoryLabels[product.category] || product.category}
          </Badge>

          <h1 className="font-display text-3xl font-bold text-foreground mb-2">
            {product.name}
          </h1>

          <p className="text-muted-foreground mb-4">
            {product.description}
          </p>

          <p className="text-3xl font-bold text-primary mb-6">
            RM {price.toFixed(2)}
          </p>

          <div className="flex items-center gap-3 mb-6">
            <span className="text-sm font-medium text-muted-foreground">
              Quantity:
            </span>

            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                className="h-9 w-9 rounded-lg"
                onClick={() =>
                  setQuantity(Math.max(1, quantity - 1))
                }
              >
                <Minus className="w-4 h-4" />
              </Button>

              <span className="w-10 text-center font-bold">
                {quantity}
              </span>

              <Button
                variant="outline"
                size="icon"
                className="h-9 w-9 rounded-lg"
                onClick={() => setQuantity(quantity + 1)}
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-10 space-y-8">
        <h2 className="font-display text-2xl font-bold text-foreground">
          Customize Your Fruits
        </h2>

        {premiumLimit > 0 && (
          <FruitSelector
            label="Premium Fruits"
            type="premium"
            fruits={premiumFruits}
            selected={selectedPremium}
            limit={premiumLimit}
            onToggle={togglePremium}
          />
        )}

        {standardLimit > 0 && (
          <FruitSelector
            label="Standard Fruits"
            type="standard"
            fruits={standardFruits}
            selected={selectedStandard}
            limit={standardLimit}
            onToggle={toggleStandard}
          />
        )}

        <div className="flex items-center justify-between p-6 rounded-2xl bg-card border border-border">
          <div>
            <p className="text-sm text-muted-foreground">
              Total
            </p>

            <p className="text-2xl font-bold text-foreground">
              RM {(price * quantity).toFixed(2)}
            </p>
          </div>

          <Button
            size="lg"
            className="gap-2 rounded-xl bg-primary hover:bg-primary/90 px-8"
            disabled={
              !isValid || addToCartMutation.isPending
            }
            onClick={handleAddToCart}
          >
            <ShoppingCart className="w-4 h-4" />
            Add to Cart
          </Button>
        </div>
      </div>
    </div>
  );
}