"use client";

import { useState } from "react";
import {
  Package,
  Truck,
  ChevronRight,
  X,
  MapPin,
  Calendar,
  CreditCard,
  CheckCircle2,
  Clock,
  Box,
  ArrowLeft,
  Leaf,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import Link from "next/link";

type OrderStatus = "delivered" | "shipped" | "processing" | "cancelled";

interface OrderItem {
  name: string;
  quantity: number;
  price: number;
}

interface Order {
  id: string;
  date: string;
  status: OrderStatus;
  items: OrderItem[];
  total: number;
  trackingNumber?: string;
}

const orders: Order[] = [
  {
    id: "SEED-2026-001",
    date: "May 7, 2026",
    status: "delivered",
    items: [
      { name: "DS-01® Daily Synbiotic — 30 Day", quantity: 1, price: 49.99 },
      { name: "DS-01® Refill Pouch", quantity: 2, price: 39.99 },
    ],
    total: 129.97,
    trackingNumber: "1Z999AA1234567890",
  },
  {
    id: "SEED-2026-002",
    date: "May 1, 2026",
    status: "shipped",
    items: [{ name: "DS-01® Daily Synbiotic — 90 Day", quantity: 1, price: 119.99 }],
    total: 119.99,
    trackingNumber: "1Z888BB9876543210",
  },
  {
    id: "SEED-2026-003",
    date: "April 22, 2026",
    status: "processing",
    items: [
      { name: "DS-01® Welcome Kit", quantity: 1, price: 0 },
      { name: "DS-01® Refill Pouch", quantity: 1, price: 39.99 },
    ],
    total: 39.99,
  },
  {
    id: "SEED-2026-004",
    date: "March 15, 2026",
    status: "delivered",
    items: [{ name: "DS-01® Daily Synbiotic — 30 Day", quantity: 1, price: 49.99 }],
    total: 49.99,
    trackingNumber: "1Z777CC5555555555",
  },
];

const statusConfig: Record<
  OrderStatus,
  { label: string; variant: "default" | "secondary" | "outline" | "destructive"; icon: typeof CheckCircle2 }
> = {
  delivered: { label: "Delivered", variant: "default", icon: CheckCircle2 },
  shipped: { label: "Shipped", variant: "secondary", icon: Truck },
  processing: { label: "Processing", variant: "outline", icon: Clock },
  cancelled: { label: "Cancelled", variant: "destructive", icon: X },
};

const trackingSteps = [
  { label: "Order Placed", date: "May 1, 2026", completed: true },
  { label: "Processing", date: "May 2, 2026", completed: true },
  { label: "Shipped", date: "May 3, 2026", completed: true },
  { label: "In Transit", date: "May 5, 2026", completed: true },
  { label: "Out for Delivery", date: "May 7, 2026", completed: false },
  { label: "Delivered", date: "Estimated May 7", completed: false },
];

export default function OrdersPage() {
  const [trackModalOpen, setTrackModalOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);

  const openTrackModal = (order: Order) => {
    setSelectedOrder(order);
    setTrackModalOpen(true);
  };

  const toggleExpand = (orderId: string) => {
    setExpandedOrder(expandedOrder === orderId ? null : orderId);
  };

  return (
    <div className="min-h-screen bg-[#f4f4ef] py-16 md:py-24 lg:py-32">
      <main className="mx-auto max-w-3xl px-4 ">
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-1 text-xs text-[#1a2e1a]/60 hover:text-[#1a2e1a] transition-colors mb-4"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to home
          </Link>
          <h1 className="text-3xl font-normal text-[#1a2e1a]">Your Orders</h1>
          <p className="mt-1 text-sm text-[#1a2e1a]/60">
            View order history and track shipments.
          </p>
        </div>

        <div className="space-y-4">
          {orders.map((order) => {
            const config = statusConfig[order.status];
            const StatusIcon = config.icon;
            const isExpanded = expandedOrder === order.id;

            return (
              <Card
                key={order.id}
                className="overflow-hidden border-0 bg-white shadow-sm transition-shadow hover:shadow-md"
              >
                <CardContent className="p-0">
                  {/* Order Header */}
                  <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#f4f4ef] text-[#1a2e1a]">
                        <Package className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <p className="text-sm font-semibold text-[#1a2e1a]">
                            {order.id}
                          </p>
                          <Badge
                            variant={config.variant}
                            className={
                              order.status === "delivered"
                                ? "bg-[#1a2e1a] text-white hover:bg-[#1a2e1a]"
                                : order.status === "shipped"
                                  ? "bg-[#4a7c4a] text-white hover:bg-[#4a7c4a]"
                                  : undefined
                            }
                          >
                            <StatusIcon className="mr-1 h-3 w-3" />
                            {config.label}
                          </Badge>
                        </div>
                        <p className="mt-0.5 text-xs text-[#1a2e1a]/50">
                          Placed on {order.date}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 sm:justify-end">
                      <p className="text-sm font-semibold text-[#1a2e1a]">
                        ${order.total.toFixed(2)}
                      </p>
                      <div className="flex gap-2">
                        {order.trackingNumber && (
                          <Button
                            size="sm"
                            onClick={() => openTrackModal(order)}
                            className="h-8 bg-[#1a2e1a] text-xs text-white hover:bg-[#1a2e1a]/90"
                          >
                            <Truck className="mr-1.5 h-3.5 w-3.5" />
                            Track
                          </Button>
                        )}
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => toggleExpand(order.id)}
                          className="h-8 border-[#1a2e1a]/10 text-xs text-[#1a2e1a] hover:bg-[#f4f4ef]"
                        >
                          Details
                          <ChevronRight
                            className={`ml-1 h-3.5 w-3.5 transition-transform ${
                              isExpanded ? "rotate-90" : ""
                            }`}
                          />
                        </Button>
                      </div>
                    </div>
                  </div>

                  {/* Expanded Details */}
                  {isExpanded && (
                    <div className="border-t border-[#1a2e1a]/5 bg-[#fafaf7] px-5 py-5">
                      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                        {/* Items */}
                        <div>
                          <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#1a2e1a]/50">
                            Items
                          </h4>
                          <div className="space-y-3">
                            {order.items.map((item, idx) => (
                              <div
                                key={idx}
                                className="flex items-center justify-between rounded-lg bg-white p-3"
                              >
                                <div className="flex items-center gap-3">
                                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#1a2e1a]/5">
                                    <Box className="h-5 w-5 text-[#1a2e1a]" />
                                  </div>
                                  <div>
                                    <p className="text-sm font-medium text-[#1a2e1a]">
                                      {item.name}
                                    </p>
                                    <p className="text-xs text-[#1a2e1a]/50">
                                      Qty: {item.quantity}
                                    </p>
                                  </div>
                                </div>
                                <p className="text-sm font-medium text-[#1a2e1a]">
                                  {item.price === 0 ? "Free" : `$${item.price.toFixed(2)}`}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Order Info */}
                        <div className="space-y-4">
                          <div>
                            <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#1a2e1a]/50">
                              Order Summary
                            </h4>
                            <div className="space-y-2 rounded-lg bg-white p-4">
                              <div className="flex justify-between text-sm">
                                <span className="text-[#1a2e1a]/60">Subtotal</span>
                                <span className="text-[#1a2e1a]">
                                  ${(order.total * 0.9).toFixed(2)}
                                </span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-[#1a2e1a]/60">Shipping</span>
                                <span className="text-[#1a2e1a]">$5.00</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-[#1a2e1a]/60">Tax</span>
                                <span className="text-[#1a2e1a]">
                                  ${(order.total * 0.08).toFixed(2)}
                                </span>
                              </div>
                              <div className="border-t border-[#1a2e1a]/10 pt-2">
                                <div className="flex justify-between text-sm font-semibold">
                                  <span className="text-[#1a2e1a]">Total</span>
                                  <span className="text-[#1a2e1a]">
                                    ${order.total.toFixed(2)}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-3">
                            <div className="rounded-lg bg-white p-3">
                              <div className="mb-1 flex items-center gap-1.5 text-[#1a2e1a]/50">
                                <Calendar className="h-3.5 w-3.5" />
                                <span className="text-xs">Order Date</span>
                              </div>
                              <p className="text-sm font-medium text-[#1a2e1a]">
                                {order.date}
                              </p>
                            </div>
                            <div className="rounded-lg bg-white p-3">
                              <div className="mb-1 flex items-center gap-1.5 text-[#1a2e1a]/50">
                                <CreditCard className="h-3.5 w-3.5" />
                                <span className="text-xs">Payment</span>
                              </div>
                              <p className="text-sm font-medium text-[#1a2e1a]">
                                Visa •••• 4242
                              </p>
                            </div>
                          </div>

                          {order.trackingNumber && (
                            <div className="rounded-lg bg-white p-3">
                              <div className="mb-1 flex items-center gap-1.5 text-[#1a2e1a]/50">
                                <MapPin className="h-3.5 w-3.5" />
                                <span className="text-xs">Tracking</span>
                              </div>
                              <p className="text-sm font-medium text-[#1a2e1a]">
                                {order.trackingNumber}
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </main>

      {/* Track Order Modal */}
      <Dialog open={trackModalOpen} onOpenChange={setTrackModalOpen}>
        <DialogContent className="max-w-md border-0 bg-white p-0">
          <DialogHeader className="border-b border-[#1a2e1a]/5 p-6 pb-4">
            <DialogTitle className="text-lg font-semibold text-[#1a2e1a]">
              Track Order
            </DialogTitle>
            <p className="text-xs text-[#1a2e1a]/50">
              {selectedOrder?.id} • {selectedOrder?.trackingNumber}
            </p>
          </DialogHeader>

          <div className="p-6">
            <div className="relative ml-2 space-y-6">
              <div className="absolute left-[11px] top-2 bottom-2 w-px bg-[#1a2e1a]/10" />
              {trackingSteps.map((step, index) => (
                <div key={index} className="relative flex items-start gap-4">
                  <div
                    className={`relative z-10 mt-0.5 h-6 w-6 shrink-0 rounded-full border-2 ${
                      step.completed
                        ? "border-[#1a2e1a] bg-[#1a2e1a]"
                        : "border-[#1a2e1a]/20 bg-white"
                    } flex items-center justify-center`}
                  >
                    {step.completed && (
                      <CheckCircle2 className="h-3.5 w-3.5 text-white" />
                    )}
                  </div>
                  <div>
                    <p
                      className={`text-sm font-medium ${
                        step.completed ? "text-[#1a2e1a]" : "text-[#1a2e1a]/40"
                      }`}
                    >
                      {step.label}
                    </p>
                    <p className="text-xs text-[#1a2e1a]/50">{step.date}</p>
                  </div>
                </div>
              ))}
            </div>

            <Button
              className="mt-8 w-full bg-[#1a2e1a] text-white hover:bg-[#1a2e1a]/90"
              onClick={() => setTrackModalOpen(false)}
            >
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}