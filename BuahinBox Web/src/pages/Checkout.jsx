import React, { useState } from "react";
import { apiFetch } from "@/lib/client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { ArrowLeft, CreditCard, CheckCircle2, Loader2 } from "lucide-react";
import { toast } from "sonner";

const timeSlots = [
  "09:00 AM - 10:00 AM",
  "10:00 AM - 11:00 AM",
  "11:00 AM - 12:00 PM",
  "12:00 PM - 01:00 PM",
  "01:00 PM - 02:00 PM",
  "02:00 PM - 03:00 PM",
  "03:00 PM - 04:00 PM",
  "04:00 PM - 05:00 PM",
  "05:00 PM - 06:00 PM",
];

export default function Checkout() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [step, setStep] = useState("details");
  const [errors, setErrors] = useState({});

  const [form, setForm] = useState({
    full_name: "",
    phone: "",
    address: "",
    delivery_date: "",
    delivery_time: "",
    notes: "",
  });

  const { data: cartItems = [], isLoading } = useQuery({
    queryKey: ["cartItems"],
    queryFn: () => apiFetch("/cart"),
    retry: false,
  });

  const totalPrice = cartItems.reduce((sum, item) => {
    return sum + Number(item.product_price || 0) * Number(item.quantity || 0);
  }, 0);

  const createOrderMutation = useMutation({
    mutationFn: async (orderData) => {
      const order = await apiFetch("/orders", {
        method: "POST",
        body: JSON.stringify(orderData),
      });

      for (const item of cartItems) {
        await apiFetch(`/cart/${item.id}`, {
          method: "DELETE",
        });
      }

      return order;
    },

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cartItems"] });
      queryClient.invalidateQueries({ queryKey: ["orders"] });
      setStep("success");
    },

    onError: (error) => {
      console.error(error);
      toast.error("Failed to create order");
    },
  });

  const updateField = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));

    if (errors[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: undefined,
      }));
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!form.full_name.trim()) newErrors.full_name = "Name is required";
    if (!form.phone.trim()) newErrors.phone = "Phone is required";
    if (!form.address.trim()) newErrors.address = "Address is required";
    if (!form.delivery_date) newErrors.delivery_date = "Date is required";
    if (!form.delivery_time) newErrors.delivery_time = "Time is required";

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleProceedToPayment = () => {
    if (!validate()) return;

    if (cartItems.length === 0) {
      toast.error("Your cart is empty");
      return;
    }

    setStep("payment");
  };

  const handleConfirmPayment = () => {
    createOrderMutation.mutate({
      ...form,
      total_price: totalPrice,
      status: "confirmed",
      payment_status: "paid",
      items: cartItems.map((item) => ({
        product_id: item.product_id,
        product_name: item.product_name,
        product_price: Number(item.product_price || 0),
        quantity: Number(item.quantity || 0),
        selected_premium_fruits: item.selected_premium_fruits || [],
        selected_standard_fruits: item.selected_standard_fruits || [],
      })),
    });
  };

  if (isLoading) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-10">
        <p className="text-muted-foreground">Loading checkout...</p>
      </div>
    );
  }

  if (step === "success") {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
            <CheckCircle2 className="w-10 h-10 text-primary" />
          </div>

          <h1 className="font-display text-3xl font-bold text-foreground mb-3">
            Order Confirmed! 🎉
          </h1>

          <p className="text-muted-foreground mb-2">
            Thank you, {form.full_name}! Your order has been placed successfully.
          </p>

          <p className="text-sm text-muted-foreground mb-8">
            Delivery on {form.delivery_date} at {form.delivery_time}
          </p>

          <div className="flex flex-col gap-3">
            <Button onClick={() => navigate("/orders")} className="rounded-xl bg-primary">
              View My Orders
            </Button>

            <Button variant="outline" onClick={() => navigate("/menu")} className="rounded-xl">
              Continue Shopping
            </Button>
          </div>
        </div>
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
            onClick={() => (step === "payment" ? setStep("details") : navigate("/cart"))}
            className="rounded-xl"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>

          <div>
            <h1 className="font-display text-3xl font-bold text-foreground">
              {step === "details" ? "Checkout" : "Payment"}
            </h1>

            <p className="text-sm text-muted-foreground">
              Step {step === "details" ? "1" : "2"} of 2
            </p>
          </div>
        </div>

        {step === "details" && (
          <div className="space-y-6">
            <div className="p-6 rounded-2xl bg-card border border-border space-y-5">
              <h2 className="font-semibold text-lg">Delivery Details</h2>

              <div className="space-y-2">
                <Label htmlFor="full_name">Full Name *</Label>
                <Input
                  id="full_name"
                  value={form.full_name}
                  onChange={(e) => updateField("full_name", e.target.value)}
                  placeholder="Enter your full name"
                  className={errors.full_name ? "border-destructive" : ""}
                />
                {errors.full_name && (
                  <p className="text-xs text-destructive">{errors.full_name}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number *</Label>
                <Input
                  id="phone"
                  value={form.phone}
                  onChange={(e) => updateField("phone", e.target.value)}
                  placeholder="+60 12-345-6789"
                  className={errors.phone ? "border-destructive" : ""}
                />
                {errors.phone && (
                  <p className="text-xs text-destructive">{errors.phone}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="address">Delivery Address *</Label>
                <Textarea
                  id="address"
                  value={form.address}
                  onChange={(e) => updateField("address", e.target.value)}
                  placeholder="Enter your full address"
                  className={errors.address ? "border-destructive" : ""}
                />
                {errors.address && (
                  <p className="text-xs text-destructive">{errors.address}</p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="delivery_date">Delivery Date *</Label>
                  <Input
                    id="delivery_date"
                    type="date"
                    value={form.delivery_date}
                    onChange={(e) => updateField("delivery_date", e.target.value)}
                    className={errors.delivery_date ? "border-destructive" : ""}
                  />
                  {errors.delivery_date && (
                    <p className="text-xs text-destructive">
                      {errors.delivery_date}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label>Delivery Time *</Label>
                  <Select
                    value={form.delivery_time}
                    onValueChange={(value) => updateField("delivery_time", value)}
                  >
                    <SelectTrigger
                      className={errors.delivery_time ? "border-destructive" : ""}
                    >
                      <SelectValue placeholder="Select time slot" />
                    </SelectTrigger>

                    <SelectContent>
                      {timeSlots.map((slot) => (
                        <SelectItem key={slot} value={slot}>
                          {slot}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  {errors.delivery_time && (
                    <p className="text-xs text-destructive">
                      {errors.delivery_time}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="notes">Notes (optional)</Label>
                <Textarea
                  id="notes"
                  value={form.notes}
                  onChange={(e) => updateField("notes", e.target.value)}
                  placeholder="Any special requests..."
                />
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-card border border-border">
              <h3 className="font-semibold mb-3">Order Summary</h3>

              {cartItems.map((item) => (
                <div key={item.id} className="flex justify-between text-sm py-1.5">
                  <span className="text-muted-foreground">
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

              <Separator className="my-3" />

              <div className="flex justify-between font-bold">
                <span>Total</span>
                <span className="text-primary">RM {totalPrice.toFixed(2)}</span>
              </div>
            </div>

            <Button
              className="w-full h-12 rounded-xl bg-primary hover:bg-primary/90 text-base gap-2"
              onClick={handleProceedToPayment}
            >
              Continue to Payment <CreditCard className="w-4 h-4" />
            </Button>
          </div>
        )}

        {step === "payment" && (
          <div className="space-y-6">
            <div className="p-6 rounded-2xl bg-card border border-border space-y-5">
              <h2 className="font-semibold text-lg flex items-center gap-2">
                <CreditCard className="w-5 h-5" /> Payment
              </h2>

              <p className="text-sm text-muted-foreground">
                This is a simulated payment. Click confirm to complete your order.
              </p>

              <div className="p-5 rounded-xl bg-muted/50 border border-border space-y-4">
                <div className="space-y-2">
                  <Label>Card Number</Label>
                  <Input value="4242 4242 4242 4242" readOnly className="bg-card" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Expiry</Label>
                    <Input value="12/28" readOnly className="bg-card" />
                  </div>

                  <div className="space-y-2">
                    <Label>CVV</Label>
                    <Input value="***" readOnly className="bg-card" />
                  </div>
                </div>
              </div>

              <div className="flex justify-between items-center pt-2">
                <span className="text-muted-foreground">Total to pay</span>
                <span className="text-2xl font-bold text-primary">
                  RM {totalPrice.toFixed(2)}
                </span>
              </div>
            </div>

            <Button
              className="w-full h-12 rounded-xl bg-primary hover:bg-primary/90 text-base gap-2"
              onClick={handleConfirmPayment}
              disabled={createOrderMutation.isPending}
            >
              {createOrderMutation.isPending ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" /> Processing...
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-4 h-4" /> Confirm Payment
                </>
              )}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}