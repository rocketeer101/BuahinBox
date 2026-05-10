import React from "react";
import { apiFetch } from "@/lib/client";
import { useQuery } from "@tanstack/react-query";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Package, Calendar, Clock, MapPin } from "lucide-react";
import { format } from "date-fns";

const statusColors = {
  pending: "bg-accent/20 text-accent-foreground",
  confirmed: "bg-primary/10 text-primary",
  preparing: "bg-secondary/30 text-secondary-foreground",
  delivering: "bg-accent/30 text-accent-foreground",
  delivered: "bg-primary/20 text-primary",
  cancelled: "bg-destructive/10 text-destructive",
};

export default function Orders() {
  const { data: orders = [], isLoading, isError } = useQuery({
    queryKey: ["orders"],
    queryFn: () => apiFetch("/orders"),
    retry: false,
  });

  if (isLoading) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-10 space-y-4">
        {Array(3).fill(0).map((_, i) => (
          <Skeleton key={i} className="h-48 rounded-2xl" />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h2 className="font-bold text-xl mb-2">Failed to load orders</h2>
        <button onClick={() => window.location.reload()}>Try Again</button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-8">
          <h1 className="font-display text-3xl font-bold text-foreground mb-1">
            My Orders
          </h1>
          <p className="text-muted-foreground text-sm">
            Track your fruit platter orders
          </p>
        </div>

        {orders.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-muted flex items-center justify-center">
              <Package className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="font-semibold text-foreground text-lg mb-2">
              No orders yet
            </h3>
            <p className="text-sm text-muted-foreground">
              Your orders will appear here once you place one.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => {
              const items = Array.isArray(order.items) ? order.items : [];

              return (
                <div
                  key={order.id}
                  className="p-5 rounded-2xl bg-card border border-border"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <p className="text-xs text-muted-foreground">
                        Order #{String(order.id).slice(-6).toUpperCase()}
                      </p>
                      <p className="font-bold text-lg text-foreground mt-0.5">
                        RM {Number(order.total_price || 0).toFixed(2)}
                      </p>
                    </div>

                    <Badge
                      className={
                        statusColors[order.status] ||
                        "bg-muted text-muted-foreground"
                      }
                    >
                      {order.status
                        ? order.status.charAt(0).toUpperCase() +
                          order.status.slice(1)
                        : "Pending"}
                    </Badge>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Calendar className="w-4 h-4 shrink-0" />
                      <span>{order.delivery_date}</span>
                    </div>

                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Clock className="w-4 h-4 shrink-0" />
                      <span>{order.delivery_time}</span>
                    </div>

                    <div className="flex items-center gap-2 text-muted-foreground col-span-2">
                      <MapPin className="w-4 h-4 shrink-0" />
                      <span className="truncate">{order.address}</span>
                    </div>
                  </div>

                  {items.length > 0 && (
                    <div className="mt-4 pt-4 border-t border-border space-y-2">
                      {items.map((item, idx) => (
                        <div key={idx} className="flex justify-between text-sm">
                          <span className="text-foreground">
                            {item.product_name} × {Number(item.quantity || 0)}
                          </span>
                          <span className="font-medium">
                            RM{" "}
                            {(
                              Number(item.product_price || 0) *
                              Number(item.quantity || 0)
                            ).toFixed(2)}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  <p className="text-xs text-muted-foreground mt-4">
                    Placed{" "}
                    {order.created_at
                      ? format(
                          new Date(order.created_at),
                          "MMM d, yyyy 'at' h:mm a"
                        )
                      : ""}
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}