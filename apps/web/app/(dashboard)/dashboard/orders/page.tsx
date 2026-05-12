"use client";

import type { ReactNode } from "react";
import { useMemo, useState } from "react";
import {
  ClipboardList,
  Eye,
  PackageCheck,
  Printer,
  ReceiptText,
  Search,
  Truck,
  X,
} from "lucide-react";
import { toast } from "sonner";

import {
  AdminPageHeader,
  AdminShell,
  MetricCard,
  SectionCard,
  StatusBadge,
} from "../_components/admin-ui";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetOverlay,
  SheetPortal,
  SheetTitle,
} from "@/components/animate-ui/components/radix/sheet";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";

type OrderStatus =
  | "PENDING"
  | "PROCESSING"
  | "SHIPPED"
  | "DELIVERED"
  | "CANCELLED";

type PaymentStatus = "PENDING" | "COMPLETED" | "FAILED" | "REFUNDED";

type OrderItem = {
  id: string;
  product: string;
  quantity: number;
  unitPrice: number;
};

type AddressSnapshot = {
  name: string;
  street: string;
  city: string;
  state: string;
  zip: string;
  country: string;
};

type Order = {
  id: string;
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  customerPhone?: string;
  isGuest: boolean;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  paymentProvider: string;
  transactionId?: string;
  subtotal: number;
  discount: number;
  shipping: number;
  tax: number;
  total: number;
  promoCode?: string;
  shippingAddress: AddressSnapshot;
  billingAddress: AddressSnapshot;
  items: OrderItem[];
  fulfillmentNote: string;
  trackingNumber?: string;
  createdAt: string;
  updatedAt: string;
};

const orderStatuses: OrderStatus[] = [
  "PENDING",
  "PROCESSING",
  "SHIPPED",
  "DELIVERED",
  "CANCELLED",
];

const paymentStatuses: PaymentStatus[] = [
  "PENDING",
  "COMPLETED",
  "FAILED",
  "REFUNDED",
];

const initialOrders: Order[] = [
  {
    id: "ord_1048",
    orderNumber: "ORD-2026-1048",
    customerName: "Maya Thompson",
    customerEmail: "maya@example.com",
    customerPhone: "+1 555 0194",
    isGuest: false,
    status: "PROCESSING",
    paymentStatus: "COMPLETED",
    paymentProvider: "Stripe",
    transactionId: "txn_93KD48",
    subtotal: 168,
    discount: 12,
    shipping: 8,
    tax: 20,
    total: 184,
    promoCode: "FOCUS20",
    shippingAddress: {
      name: "Maya Thompson",
      street: "214 Cedar Avenue",
      city: "Austin",
      state: "TX",
      zip: "78701",
      country: "US",
    },
    billingAddress: {
      name: "Maya Thompson",
      street: "214 Cedar Avenue",
      city: "Austin",
      state: "TX",
      zip: "78701",
      country: "US",
    },
    items: [
      {
        id: "item_1",
        product: "AM-02 Focus Capsules",
        quantity: 2,
        unitPrice: 64,
      },
      {
        id: "item_2",
        product: "Daily Microbiome Blend",
        quantity: 1,
        unitPrice: 40,
      },
    ],
    fulfillmentNote: "Pack with insulated insert.",
    createdAt: "2026-05-06T09:30:00.000Z",
    updatedAt: "2026-05-06T12:15:00.000Z",
  },
  {
    id: "ord_1047",
    orderNumber: "ORD-2026-1047",
    customerName: "Guest checkout",
    customerEmail: "guest1047@example.com",
    isGuest: true,
    status: "PENDING",
    paymentStatus: "PENDING",
    paymentProvider: "PayPal",
    subtotal: 92,
    discount: 0,
    shipping: 0,
    tax: 0,
    total: 92,
    shippingAddress: {
      name: "Guest checkout",
      street: "89 Pine Street",
      city: "Denver",
      state: "CO",
      zip: "80202",
      country: "US",
    },
    billingAddress: {
      name: "Guest checkout",
      street: "89 Pine Street",
      city: "Denver",
      state: "CO",
      zip: "80202",
      country: "US",
    },
    items: [
      {
        id: "item_3",
        product: "Daily Microbiome Blend",
        quantity: 1,
        unitPrice: 48,
      },
      {
        id: "item_4",
        product: "Recovery Greens Pack",
        quantity: 1,
        unitPrice: 44,
      },
    ],
    fulfillmentNote: "Await payment confirmation.",
    createdAt: "2026-05-06T07:05:00.000Z",
    updatedAt: "2026-05-06T07:05:00.000Z",
  },
  {
    id: "ord_1046",
    orderNumber: "ORD-2026-1046",
    customerName: "Arif Rahman",
    customerEmail: "arif@example.com",
    customerPhone: "+1 555 0127",
    isGuest: false,
    status: "SHIPPED",
    paymentStatus: "COMPLETED",
    paymentProvider: "Stripe",
    transactionId: "txn_11KJ20",
    subtotal: 228,
    discount: 0,
    shipping: 9.5,
    tax: 9,
    total: 246.5,
    trackingNumber: "1Z999AA10123456784",
    shippingAddress: {
      name: "Arif Rahman",
      street: "42 Lakeview Road",
      city: "Seattle",
      state: "WA",
      zip: "98101",
      country: "US",
    },
    billingAddress: {
      name: "Arif Rahman",
      street: "42 Lakeview Road",
      city: "Seattle",
      state: "WA",
      zip: "98101",
      country: "US",
    },
    items: [
      {
        id: "item_5",
        product: "AM-02 Focus Capsules",
        quantity: 3,
        unitPrice: 64,
      },
      {
        id: "item_6",
        product: "Sleep Reset Sachets",
        quantity: 1,
        unitPrice: 36,
      },
    ],
    fulfillmentNote: "Shipped by ground service.",
    createdAt: "2026-05-05T15:40:00.000Z",
    updatedAt: "2026-05-06T08:20:00.000Z",
  },
  {
    id: "ord_1045",
    orderNumber: "ORD-2026-1045",
    customerName: "Nora Wilson",
    customerEmail: "nora@example.com",
    isGuest: false,
    status: "DELIVERED",
    paymentStatus: "COMPLETED",
    paymentProvider: "Stripe",
    transactionId: "txn_75BC90",
    subtotal: 128,
    discount: 0,
    shipping: 0,
    tax: 0,
    total: 128,
    trackingNumber: "9400111899560000000000",
    shippingAddress: {
      name: "Nora Wilson",
      street: "16 Birch Lane",
      city: "Portland",
      state: "OR",
      zip: "97201",
      country: "US",
    },
    billingAddress: {
      name: "Nora Wilson",
      street: "16 Birch Lane",
      city: "Portland",
      state: "OR",
      zip: "97201",
      country: "US",
    },
    items: [
      {
        id: "item_7",
        product: "AM-02 Focus Capsules",
        quantity: 2,
        unitPrice: 64,
      },
    ],
    fulfillmentNote: "Delivered and closed.",
    createdAt: "2026-05-04T10:10:00.000Z",
    updatedAt: "2026-05-05T18:25:00.000Z",
  },
];

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<OrderStatus | "ALL">("ALL");
  const [paymentFilter, setPaymentFilter] = useState<PaymentStatus | "ALL">(
    "ALL",
  );
  const [selectedOrderIds, setSelectedOrderIds] = useState<string[]>([]);
  const [activeOrderId, setActiveOrderId] = useState<string | null>(null);
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  const activeOrder = orders.find((order) => order.id === activeOrderId) ?? null;

  const filteredOrders = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return orders.filter((order) => {
      const matchesQuery = [
        order.orderNumber,
        order.customerName,
        order.customerEmail,
        order.trackingNumber ?? "",
      ]
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery);

      const matchesStatus =
        statusFilter === "ALL" || order.status === statusFilter;
      const matchesPayment =
        paymentFilter === "ALL" || order.paymentStatus === paymentFilter;

      return matchesQuery && matchesStatus && matchesPayment;
    });
  }, [orders, paymentFilter, query, statusFilter]);

  const metrics = useMemo(
    () => ({
      pending: orders.filter((order) => order.status === "PENDING").length,
      processing: orders.filter((order) => order.status === "PROCESSING")
        .length,
      shipped: orders.filter((order) => order.status === "SHIPPED").length,
      invoices: orders.length,
    }),
    [orders],
  );

  function updateOrder(id: string, updates: Partial<Order>) {
    setOrders((currentOrders) =>
      currentOrders.map((order) =>
        order.id === id
          ? {
              ...order,
              ...updates,
              updatedAt: new Date().toISOString(),
            }
          : order,
      ),
    );
  }

  function updateSelectedOrders(status: OrderStatus) {
    if (selectedOrderIds.length === 0) {
      toast.error("No orders selected", {
        description: "Select at least one order before applying a batch action.",
      });
      return;
    }

    setOrders((currentOrders) =>
      currentOrders.map((order) =>
        selectedOrderIds.includes(order.id)
          ? { ...order, status, updatedAt: new Date().toISOString() }
          : order,
      ),
    );
    toast.success("Batch updated", {
      description: `${selectedOrderIds.length} order(s) moved to ${formatStatus(status)}.`,
    });
  }

  function toggleOrderSelection(id: string) {
    setSelectedOrderIds((currentIds) =>
      currentIds.includes(id)
        ? currentIds.filter((currentId) => currentId !== id)
        : [...currentIds, id],
    );
  }

  function toggleVisibleOrders() {
    const visibleIds = filteredOrders.map((order) => order.id);
    const allVisibleSelected = visibleIds.every((id) =>
      selectedOrderIds.includes(id),
    );

    setSelectedOrderIds((currentIds) =>
      allVisibleSelected
        ? currentIds.filter((id) => !visibleIds.includes(id))
        : Array.from(new Set([...currentIds, ...visibleIds])),
    );
  }

  function createOrder(formData: FormData) {
    const subtotal = Number(formData.get("subtotal") ?? 0);
    const shipping = Number(formData.get("shipping") ?? 0);
    const tax = Number(formData.get("tax") ?? 0);
    const discount = Number(formData.get("discount") ?? 0);
    const total = subtotal + shipping + tax - discount;
    const now = new Date().toISOString();
    const nextNumber = `ORD-2026-${String(1049 + orders.length).padStart(4, "0")}`;

    const address: AddressSnapshot = {
      name: String(formData.get("customerName") || "Guest checkout"),
      street: String(formData.get("street") || ""),
      city: String(formData.get("city") || ""),
      state: String(formData.get("state") || ""),
      zip: String(formData.get("zip") || ""),
      country: String(formData.get("country") || "US"),
    };

    const newOrder: Order = {
      id: `ord_${Date.now()}`,
      orderNumber: nextNumber,
      customerName: address.name,
      customerEmail: String(formData.get("customerEmail") || ""),
      customerPhone: String(formData.get("customerPhone") || ""),
      isGuest: formData.get("customerType") === "guest",
      status: "PENDING",
      paymentStatus: "PENDING",
      paymentProvider: String(formData.get("paymentProvider") || "Manual"),
      subtotal,
      discount,
      shipping,
      tax,
      total,
      promoCode: String(formData.get("promoCode") || ""),
      shippingAddress: address,
      billingAddress: address,
      items: [
        {
          id: `item_${Date.now()}`,
          product: String(formData.get("productName") || "Manual order item"),
          quantity: Number(formData.get("quantity") || 1),
          unitPrice: subtotal,
        },
      ],
      fulfillmentNote: String(formData.get("fulfillmentNote") || ""),
      createdAt: now,
      updatedAt: now,
    };

    setOrders((currentOrders) => [newOrder, ...currentOrders]);
    setIsCreateOpen(false);
    setActiveOrderId(newOrder.id);
    toast.success("Order created", {
      description: `${newOrder.orderNumber} is ready for review.`,
    });
  }

  return (
    <AdminShell>
      <AdminPageHeader
        eyebrow="Commerce"
        title="Orders"
        description="Manage order statuses, guest details, address snapshots, line items, promo code usage, and fulfillment state."
        action="Create order"
        onActionClick={() => setIsCreateOpen(true)}
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="Pending"
          value={String(metrics.pending)}
          detail="Needs review"
          icon={ClipboardList}
        />
        <MetricCard
          label="Processing"
          value={String(metrics.processing)}
          detail="Packing"
          icon={PackageCheck}
        />
        <MetricCard
          label="Shipped"
          value={String(metrics.shipped)}
          detail="In transit"
          icon={Truck}
        />
        <MetricCard
          label="Invoices"
          value={String(metrics.invoices)}
          detail="Generated"
          icon={ReceiptText}
        />
      </div>

      <SectionCard
        title="Order queue"
        description="Search, filter, select, inspect, and update order fulfillment."
      >
        <div className="space-y-4">
          <div className="grid gap-3 lg:grid-cols-[1fr_180px_180px_auto]">
            <div className="flex h-10 items-center gap-2 rounded-lg border border-border bg-background px-3">
              <Search className="size-4 text-muted-foreground" />
              <Input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                className="h-8 border-0 px-0 focus-visible:ring-0"
                placeholder="Search order, customer, email, tracking"
              />
            </div>

            <Select
              value={statusFilter}
              onValueChange={(value) =>
                setStatusFilter(value as OrderStatus | "ALL")
              }
            >
              <SelectTrigger className="h-10 w-full bg-background">
                <SelectValue placeholder="Order status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ALL">All statuses</SelectItem>
                {orderStatuses.map((status) => (
                  <SelectItem key={status} value={status}>
                    {formatStatus(status)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select
              value={paymentFilter}
              onValueChange={(value) =>
                setPaymentFilter(value as PaymentStatus | "ALL")
              }
            >
              <SelectTrigger className="h-10 w-full bg-background">
                <SelectValue placeholder="Payment status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ALL">All payments</SelectItem>
                {paymentStatuses.map((status) => (
                  <SelectItem key={status} value={status}>
                    {formatStatus(status)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Button
              type="button"
              variant="outline"
              className="h-10"
              onClick={() => window.print()}
            >
              <Printer className="size-4" />
              Print batch
            </Button>
          </div>

          <div className="flex flex-col gap-3 rounded-xl border border-border bg-card p-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-muted-foreground">
              {selectedOrderIds.length} selected from {filteredOrders.length}{" "}
              visible orders.
            </p>
            <div className="flex flex-wrap gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => updateSelectedOrders("PROCESSING")}
              >
                Move to processing
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => updateSelectedOrders("SHIPPED")}
              >
                Mark shipped
              </Button>
              <Button
                type="button"
                variant="destructive"
                onClick={() => updateSelectedOrders("CANCELLED")}
              >
                Cancel selected
              </Button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[980px] border-separate border-spacing-y-2 text-left text-sm">
              <thead className="text-xs uppercase text-muted-foreground">
                <tr>
                  <th className="px-3 py-2">
                    <Checkbox
                      checked={
                        filteredOrders.length > 0 &&
                        filteredOrders.every((order) =>
                          selectedOrderIds.includes(order.id),
                        )
                      }
                      onCheckedChange={toggleVisibleOrders}
                      aria-label="Select visible orders"
                    />
                  </th>
                  <th className="px-3 py-2">Order</th>
                  <th className="px-3 py-2">Customer</th>
                  <th className="px-3 py-2">Status</th>
                  <th className="px-3 py-2">Payment</th>
                  <th className="px-3 py-2">Items</th>
                  <th className="px-3 py-2 text-right">Total</th>
                  <th className="px-3 py-2 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map((order) => (
                  <tr key={order.id} className="bg-muted/45">
                    <td className="rounded-l-xl px-3 py-4">
                      <Checkbox
                        checked={selectedOrderIds.includes(order.id)}
                        onCheckedChange={() => toggleOrderSelection(order.id)}
                        aria-label={`Select ${order.orderNumber}`}
                      />
                    </td>
                    <td className="px-3 py-4">
                      <p className="font-semibold">{order.orderNumber}</p>
                      <p className="text-xs text-muted-foreground">
                        {formatDate(order.createdAt)}
                      </p>
                    </td>
                    <td className="px-3 py-4">
                      <p className="font-medium">{order.customerName}</p>
                      <p className="text-xs text-muted-foreground">
                        {order.isGuest ? "Guest" : "Registered"} ·{" "}
                        {order.customerEmail}
                      </p>
                    </td>
                    <td className="px-3 py-4">
                      <StatusBadge>{formatStatus(order.status)}</StatusBadge>
                    </td>
                    <td className="px-3 py-4">
                      <StatusBadge>
                        {formatStatus(order.paymentStatus)}
                      </StatusBadge>
                    </td>
                    <td className="px-3 py-4 text-muted-foreground">
                      {order.items.length} line item(s)
                    </td>
                    <td className="px-3 py-4 text-right font-bold">
                      {formatCurrency(order.total)}
                    </td>
                    <td className="rounded-r-xl px-3 py-4 text-right">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => setActiveOrderId(order.id)}
                      >
                        <Eye className="size-4" />
                        Manage
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredOrders.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border bg-background p-8 text-center">
              <p className="font-semibold text-foreground">No orders found</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Adjust search or filters to see more orders.
              </p>
            </div>
          ) : null}
        </div>
      </SectionCard>

      <OrderDetailsSheet
        order={activeOrder}
        onClose={() => setActiveOrderId(null)}
        onUpdate={updateOrder}
      />

      <CreateOrderSheet
        open={isCreateOpen}
        onOpenChange={setIsCreateOpen}
        onCreate={createOrder}
      />
    </AdminShell>
  );
}

function OrderDetailsSheet({
  order,
  onClose,
  onUpdate,
}: {
  order: Order | null;
  onClose: () => void;
  onUpdate: (id: string, updates: Partial<Order>) => void;
}) {
  return (
    <Sheet
      open={Boolean(order)}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <SheetPortal>
        <SheetOverlay className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm" />
        <SheetContent
          side="right"
          className="z-50 flex h-dvh w-full max-w-xl flex-col border-l border-border bg-background shadow-2xl sm:max-w-3xl"
        >
          {order ? (
            <>
              <SheetHeader className="flex flex-row items-start justify-between gap-4 border-b border-border px-6 py-5">
                <div>
                  <SheetTitle className="text-2xl font-bold text-foreground">
                    {order.orderNumber}
                  </SheetTitle>
                  <SheetDescription className="mt-1 text-sm text-muted-foreground">
                    Manage status, payment, address snapshots, line items, and
                    fulfillment details.
                  </SheetDescription>
                </div>
                <SheetClose asChild>
                  <Button variant="ghost" size="icon" aria-label="Close order">
                    <X className="size-4" />
                  </Button>
                </SheetClose>
              </SheetHeader>

              <Tabs defaultValue="summary" className="min-h-0 flex-1">
                <div className="border-b border-border px-6 py-3">
                  <TabsList className="h-auto w-full flex-wrap justify-start">
                    <TabsTrigger value="summary">Summary</TabsTrigger>
                    <TabsTrigger value="items">Items</TabsTrigger>
                    <TabsTrigger value="addresses">Addresses</TabsTrigger>
                    <TabsTrigger value="fulfillment">Fulfillment</TabsTrigger>
                  </TabsList>
                </div>

                <div className="min-h-0 flex-1 overflow-y-auto px-6 py-5">
                  <TabsContent value="summary" className="m-0 space-y-6">
                    <Panel title="Order state">
                      <div className="grid gap-4 sm:grid-cols-2">
                        <Field label="Order status" htmlFor="detail-status">
                          <Select
                            value={order.status}
                            onValueChange={(value) => {
                              onUpdate(order.id, {
                                status: value as OrderStatus,
                              });
                              toast.success("Order status updated");
                            }}
                          >
                            <SelectTrigger id="detail-status" className="w-full">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {orderStatuses.map((status) => (
                                <SelectItem key={status} value={status}>
                                  {formatStatus(status)}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </Field>

                        <Field
                          label="Payment status"
                          htmlFor="detail-payment-status"
                        >
                          <Select
                            value={order.paymentStatus}
                            onValueChange={(value) => {
                              onUpdate(order.id, {
                                paymentStatus: value as PaymentStatus,
                              });
                              toast.success("Payment status updated");
                            }}
                          >
                            <SelectTrigger
                              id="detail-payment-status"
                              className="w-full"
                            >
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {paymentStatuses.map((status) => (
                                <SelectItem key={status} value={status}>
                                  {formatStatus(status)}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </Field>
                      </div>
                    </Panel>

                    <Panel title="Customer">
                      <DetailGrid
                        items={[
                          ["Name", order.customerName],
                          ["Email", order.customerEmail],
                          ["Phone", order.customerPhone || "Not provided"],
                          ["Type", order.isGuest ? "Guest" : "Registered"],
                        ]}
                      />
                    </Panel>

                    <Panel title="Payment and totals">
                      <DetailGrid
                        items={[
                          ["Provider", order.paymentProvider],
                          ["Transaction", order.transactionId || "Not captured"],
                          ["Promo code", order.promoCode || "None"],
                          ["Subtotal", formatCurrency(order.subtotal)],
                          ["Discount", formatCurrency(order.discount)],
                          ["Shipping", formatCurrency(order.shipping)],
                          ["Tax", formatCurrency(order.tax)],
                          ["Total", formatCurrency(order.total)],
                        ]}
                      />
                    </Panel>
                  </TabsContent>

                  <TabsContent value="items" className="m-0">
                    <Panel title="Line items">
                      <div className="overflow-x-auto">
                        <table className="w-full min-w-[520px] text-left text-sm">
                          <thead className="border-b border-border text-xs uppercase text-muted-foreground">
                            <tr>
                              <th className="py-2">Product</th>
                              <th className="py-2">Qty</th>
                              <th className="py-2">Unit</th>
                              <th className="py-2 text-right">Total</th>
                            </tr>
                          </thead>
                          <tbody>
                            {order.items.map((item) => (
                              <tr key={item.id} className="border-b border-border">
                                <td className="py-3 font-medium">
                                  {item.product}
                                </td>
                                <td className="py-3">{item.quantity}</td>
                                <td className="py-3">
                                  {formatCurrency(item.unitPrice)}
                                </td>
                                <td className="py-3 text-right font-semibold">
                                  {formatCurrency(
                                    item.quantity * item.unitPrice,
                                  )}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </Panel>
                  </TabsContent>

                  <TabsContent value="addresses" className="m-0 space-y-6">
                    <Panel title="Shipping address">
                      <AddressBlock address={order.shippingAddress} />
                    </Panel>
                    <Panel title="Billing address">
                      <AddressBlock address={order.billingAddress} />
                    </Panel>
                  </TabsContent>

                  <TabsContent value="fulfillment" className="m-0 space-y-6">
                    <FulfillmentEditor
                      key={order.id}
                      order={order}
                      onUpdate={onUpdate}
                    />
                  </TabsContent>
                </div>
              </Tabs>

              <SheetFooter className="flex flex-col-reverse gap-3 border-t border-border px-6 py-4 sm:flex-row sm:justify-end">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => window.print()}
                >
                  <Printer className="size-4" />
                  Print invoice
                </Button>
                <Button
                  type="button"
                  variant="destructive"
                  onClick={() => {
                    onUpdate(order.id, { status: "CANCELLED" });
                    toast.success("Order cancelled");
                  }}
                >
                  Cancel order
                </Button>
              </SheetFooter>
            </>
          ) : null}
        </SheetContent>
      </SheetPortal>
    </Sheet>
  );
}

function CreateOrderSheet({
  onCreate,
  onOpenChange,
  open,
}: {
  onCreate: (formData: FormData) => void;
  onOpenChange: (open: boolean) => void;
  open: boolean;
}) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetPortal>
        <SheetOverlay className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm" />
        <SheetContent
          side="right"
          className="z-50 flex h-dvh w-full max-w-xl flex-col border-l border-border bg-background shadow-2xl sm:max-w-2xl"
        >
          <SheetHeader className="flex flex-row items-start justify-between gap-4 border-b border-border px-6 py-5">
            <div>
              <SheetTitle className="text-2xl font-bold text-foreground">
                Create order
              </SheetTitle>
              <SheetDescription className="mt-1 text-sm text-muted-foreground">
                Capture a manual order for guest or registered customers.
              </SheetDescription>
            </div>
            <SheetClose asChild>
              <Button variant="ghost" size="icon" aria-label="Close create order">
                <X className="size-4" />
              </Button>
            </SheetClose>
          </SheetHeader>

          <form
            action={onCreate}
            className="flex min-h-0 flex-1 flex-col"
          >
            <div className="flex-1 space-y-6 overflow-y-auto px-6 py-5">
              <Panel title="Customer">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Customer type" htmlFor="customer-type">
                    <Select name="customerType" defaultValue="registered">
                      <SelectTrigger id="customer-type" className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="registered">Registered</SelectItem>
                        <SelectItem value="guest">Guest</SelectItem>
                      </SelectContent>
                    </Select>
                  </Field>
                  <Field label="Customer name" htmlFor="customer-name">
                    <Input id="customer-name" name="customerName" required />
                  </Field>
                  <Field label="Email" htmlFor="customer-email">
                    <Input
                      id="customer-email"
                      name="customerEmail"
                      type="email"
                      required
                    />
                  </Field>
                  <Field label="Phone" htmlFor="customer-phone">
                    <Input id="customer-phone" name="customerPhone" />
                  </Field>
                </div>
              </Panel>

              <Panel title="Address snapshot">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Street" htmlFor="street">
                    <Input id="street" name="street" required />
                  </Field>
                  <Field label="City" htmlFor="city">
                    <Input id="city" name="city" required />
                  </Field>
                  <Field label="State" htmlFor="state">
                    <Input id="state" name="state" required />
                  </Field>
                  <Field label="ZIP" htmlFor="zip">
                    <Input id="zip" name="zip" required />
                  </Field>
                  <Field label="Country" htmlFor="country">
                    <Input id="country" name="country" defaultValue="US" />
                  </Field>
                </div>
              </Panel>

              <Panel title="Items and totals">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Product" htmlFor="product-name">
                    <Input
                      id="product-name"
                      name="productName"
                      placeholder="AM-02 Focus Capsules"
                      required
                    />
                  </Field>
                  <Field label="Quantity" htmlFor="quantity">
                    <Input
                      id="quantity"
                      name="quantity"
                      type="number"
                      min="1"
                      defaultValue="1"
                    />
                  </Field>
                  <Field label="Subtotal" htmlFor="subtotal">
                    <Input
                      id="subtotal"
                      name="subtotal"
                      type="number"
                      min="0"
                      step="0.01"
                      required
                    />
                  </Field>
                  <Field label="Discount" htmlFor="discount">
                    <Input
                      id="discount"
                      name="discount"
                      type="number"
                      min="0"
                      step="0.01"
                      defaultValue="0"
                    />
                  </Field>
                  <Field label="Shipping" htmlFor="shipping">
                    <Input
                      id="shipping"
                      name="shipping"
                      type="number"
                      min="0"
                      step="0.01"
                      defaultValue="0"
                    />
                  </Field>
                  <Field label="Tax" htmlFor="tax">
                    <Input
                      id="tax"
                      name="tax"
                      type="number"
                      min="0"
                      step="0.01"
                      defaultValue="0"
                    />
                  </Field>
                  <Field label="Promo code" htmlFor="promo-code">
                    <Input id="promo-code" name="promoCode" />
                  </Field>
                  <Field label="Payment provider" htmlFor="payment-provider">
                    <Input
                      id="payment-provider"
                      name="paymentProvider"
                      defaultValue="Manual"
                    />
                  </Field>
                </div>
              </Panel>

              <Panel title="Fulfillment">
                <Field label="Fulfillment note" htmlFor="create-note">
                  <Textarea
                    id="create-note"
                    name="fulfillmentNote"
                    placeholder="Packing or support notes."
                  />
                </Field>
              </Panel>
            </div>

            <SheetFooter className="flex flex-col-reverse gap-3 border-t border-border px-6 py-4 sm:flex-row sm:justify-end">
              <SheetClose asChild>
                <Button type="button" variant="outline">
                  Cancel
                </Button>
              </SheetClose>
              <Button type="submit">Create order</Button>
            </SheetFooter>
          </form>
        </SheetContent>
      </SheetPortal>
    </Sheet>
  );
}

function FulfillmentEditor({
  onUpdate,
  order,
}: {
  onUpdate: (id: string, updates: Partial<Order>) => void;
  order: Order;
}) {
  const [fulfillmentNote, setFulfillmentNote] = useState(order.fulfillmentNote);
  const [trackingNumber, setTrackingNumber] = useState(
    order.trackingNumber ?? "",
  );

  return (
    <Panel title="Fulfillment details">
      <div className="grid gap-4">
        <Field label="Tracking number" htmlFor="tracking-number">
          <Input
            id="tracking-number"
            value={trackingNumber}
            onChange={(event) => setTrackingNumber(event.target.value)}
            placeholder="1Z999AA10123456784"
          />
        </Field>
        <Field label="Fulfillment note" htmlFor="fulfillment-note">
          <Textarea
            id="fulfillment-note"
            value={fulfillmentNote}
            onChange={(event) => setFulfillmentNote(event.target.value)}
            placeholder="Packing, delivery, refund, or support notes."
          />
        </Field>
        <Button
          type="button"
          onClick={() => {
            onUpdate(order.id, {
              fulfillmentNote,
              trackingNumber,
              status:
                trackingNumber && order.status !== "DELIVERED"
                  ? "SHIPPED"
                  : order.status,
            });
            toast.success("Fulfillment saved");
          }}
        >
          Save fulfillment
        </Button>
      </div>
    </Panel>
  );
}

function Panel({
  children,
  title,
}: {
  children: ReactNode;
  title: string;
}) {
  return (
    <section className="space-y-4 rounded-xl border border-border bg-card/60 p-4">
      <h3 className="text-base font-bold text-foreground">{title}</h3>
      {children}
    </section>
  );
}

function Field({
  children,
  htmlFor,
  label,
}: {
  children: ReactNode;
  htmlFor: string;
  label: string;
}) {
  return (
    <div className="grid gap-2">
      <Label htmlFor={htmlFor}>{label}</Label>
      {children}
    </div>
  );
}

function DetailGrid({ items }: { items: Array<[string, string]> }) {
  return (
    <dl className="grid gap-3 sm:grid-cols-2">
      {items.map(([label, value]) => (
        <div key={label} className="rounded-lg bg-background p-3">
          <dt className="text-xs uppercase text-muted-foreground">{label}</dt>
          <dd className="mt-1 font-semibold text-foreground">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function AddressBlock({ address }: { address: AddressSnapshot }) {
  return (
    <address className="not-italic text-sm leading-6 text-muted-foreground">
      <p className="font-semibold text-foreground">{address.name}</p>
      <p>{address.street}</p>
      <p>
        {address.city}, {address.state} {address.zip}
      </p>
      <p>{address.country}</p>
    </address>
  );
}

function formatStatus(status: string) {
  return status
    .split("_")
    .map((word) => word.charAt(0) + word.slice(1).toLowerCase())
    .join(" ");
}

function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(value);
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(value));
}
