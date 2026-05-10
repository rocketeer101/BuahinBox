import React from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { AlertCircle } from "lucide-react";

export default function FruitSelector({
  label,
  type,
  fruits,
  selected,
  limit,
  onToggle,
}) {
  const isAtLimit = selected.length >= limit;
  const isOverLimit = selected.length > limit;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h4 className="font-semibold text-foreground">
          {label}
          <span className="text-sm font-normal text-muted-foreground ml-2">
            (Select {limit})
          </span>
        </h4>
        <Badge
          variant={isOverLimit ? "destructive" : selected.length === limit ? "default" : "secondary"}
          className="text-xs"
        >
          {selected.length} / {limit}
        </Badge>
      </div>

      {isOverLimit && (
        <div className="flex items-center gap-2 text-sm text-destructive bg-destructive/10 p-2 rounded-lg">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>Please select only {limit} {type} fruit{limit !== 1 ? "s" : ""}.</span>
        </div>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
        {fruits.map((fruit) => {
          const isSelected = selected.includes(fruit.name);
          const disabled = !isSelected && isAtLimit;

          return (
            <label
              key={fruit.id}
              className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                isSelected
                  ? "border-primary bg-primary/5"
                  : disabled
                  ? "border-border bg-muted/50 opacity-50 cursor-not-allowed"
                  : "border-border hover:border-primary/30 hover:bg-muted/30"
              }`}
            >
              <Checkbox
                checked={isSelected}
                disabled={disabled}
                onCheckedChange={() => onToggle(fruit.name)}
              />
              <div className="flex items-center gap-2 min-w-0">
                {fruit.image_url && (
                  <img
                    src={fruit.image_url}
                    alt={fruit.name}
                    className="w-6 h-6 rounded-full object-cover"
                  />
                )}
                <span className="text-sm font-medium truncate">{fruit.name}</span>
              </div>
            </label>
          );
        })}
      </div>
    </div>
  );
}