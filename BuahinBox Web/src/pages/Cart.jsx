import React from "react";
import { apiFetch } from "@/lib/client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ShoppingCart, ArrowLeft, ArrowRight } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";
import CartItemCard from "../components/cart/CartItemCard";

export default function Cart() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const { data: cartItems = [], isLoading, isError } = useQuery({
    queryKey: ["cartItems"],
    queryFn: () => apiFetch("/cart"),
    retry: false,
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) =>
      apiFetch(`/cart/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
      }),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cartItems"] });
    },

    onError: () => {
      toast.error("Failed to update item");
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id) =>
      apiFetch(`/cart/${id}`, {
        method: "DELETE",
      }),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cartItems"] });
      toast.success("Item removed from cart");
    },

    onError: () => {
      toast.error("Failed to remove item");
    },
  });

  const handleUpdateQuantity = (id, newQty) => {
    updateMutation.mutate({
      id,
      data: {
        quantity: newQty,
      },
    });
  };

  const handleRemove = (id) => {
    deleteMutation.mutate(id);
  };

  const subtotal = cartItems.reduce((sum, item) => {
    return (
      sum +
      Number(item.product_price || 0) *
        Number(item.quantity || 0)
    );
  }, 0);

  if (isLoading) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-10 space-y-4">
        <Skeleton className="h-8 w-40" />

        {Array(3)
          .fill(0)
          .map((_, i) => (
            <Skeleton key={i} className="h-32 rounded-2xl" />
          ))}
      </div>
    );
  }

  if (isError) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h2 className="font-bold text-xl mb-2">
          Failed to load cart
        </h2>

        <p className="text-muted-foreground mb-6">
          Please make sure the backend server is running.
        </p>

        <Button onClick={() => window.location.reload()}>
          Try Again
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex items-center gap-3 mb-8">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate("/menu")}
            className="rounded-xl"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>

          <div>
            <h1 className="font-display text-3xl font-bold text-foreground">
              Your Cart
            </h1>

            <p className="text-sm text-muted-foreground">
              {cartItems.length} item
              {cartItems.length !== 1 ? "s" : ""} in your cart
            </p>
          </div>
        </div>

        {cartItems.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-muted flex items-center justify-center">
              <ShoppingCart className="w-8 h-8 text-muted-foreground" />
            </div>

            <h3 className="font-semibold text-foreground text-lg mb-2">
              Cart is empty
            </h3>

            <p className="text-sm text-muted-foreground mb-6">
              Start adding some delicious fruit platters!
            </p>

            <Link to="/menu">
              <Button className="gap-2 rounded-xl bg-primary">
                Browse Menu <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        ) : (
          <>
            <div className="space-y-3">
              {cartItems.map((item) => (
                <CartItemCard
                  key={item.id}
                  item={item}
                  onUpdateQuantity={handleUpdateQuantity}
                  onRemove={handleRemove}
                />
              ))}
            </div>

            <Separator className="my-6" />

            <div className="p-6 rounded-2xl bg-card border border-border">
              <div className="flex justify-between items-center mb-2">
                <span className="text-muted-foreground">
                  Subtotal
                </span>

                <span className="font-semibold">
                  RM {subtotal.toFixed(2)}
                </span>
              </div>

              <div className="flex justify-between items-center mb-4">
                <span className="text-muted-foreground">
                  Delivery
                </span>

                <span className="text-sm text-muted-foreground">
                  Calculated at checkout
                </span>
              </div>

              <Separator className="my-4" />

              <div className="flex justify-between items-center mb-6">
                <span className="font-bold text-lg">
                  Total
                </span>

                <span className="font-bold text-xl text-primary">
                  RM {subtotal.toFixed(2)}
                </span>
              </div>

              <Link to="/checkout">
                <Button className="w-full gap-2 rounded-xl bg-primary hover:bg-primary/90 h-12 text-base">
                  Proceed to Checkout{" "}
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}