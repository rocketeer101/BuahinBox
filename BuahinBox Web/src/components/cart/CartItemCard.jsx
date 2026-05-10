import React from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Minus, Plus, Trash2 } from "lucide-react";

export default function CartItemCard({ item, onUpdateQuantity, onRemove }) {
  const price = Number(item.product_price || 0);
  const quantity = Number(item.quantity || 0);
  const total = price * quantity;

  return (
    <div className="flex gap-4 p-4 rounded-2xl bg-card border border-border">
      <div className="w-20 h-20 rounded-xl bg-muted flex items-center justify-center text-3xl shrink-0">
        🍉
      </div>

      <div className="flex-1 min-w-0">
        <h4 className="font-semibold text-foreground truncate">
          {item.product_name}
        </h4>

        <p className="text-sm text-primary font-bold mt-0.5">
          RM {price.toFixed(2)}
        </p>

        {item.selected_premium_fruits?.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-2">
            {item.selected_premium_fruits.map((fruit) => (
              <Badge
                key={fruit}
                variant="secondary"
                className="text-xs bg-accent/20 text-accent-foreground"
              >
                ⭐ {fruit}
              </Badge>
            ))}
          </div>
        )}

        {item.selected_standard_fruits?.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-1">
            {item.selected_standard_fruits.map((fruit) => (
              <Badge key={fruit} variant="secondary" className="text-xs">
                {fruit}
              </Badge>
            ))}
          </div>
        )}

        <div className="flex items-center justify-between mt-3">
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8 rounded-lg"
              onClick={() => onUpdateQuantity(item.id, Math.max(1, quantity - 1))}
            >
              <Minus className="w-3 h-3" />
            </Button>

            <span className="w-8 text-center font-semibold text-sm">
              {quantity}
            </span>

            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8 rounded-lg"
              onClick={() => onUpdateQuantity(item.id, quantity + 1)}
            >
              <Plus className="w-3 h-3" />
            </Button>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-bold text-foreground">
              RM {total.toFixed(2)}
            </span>

            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-destructive hover:bg-destructive/10"
              onClick={() => onRemove(item.id)}
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}