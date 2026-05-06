"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BadgeCheck,
  BadgePercent,
  Boxes,
  CreditCard,
  Home,
  Layers3,
  LayoutDashboard,
  Package,
  ShoppingCart,
  Star,
  Tags,
  TicketPercent,
  UsersRound,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenuBadge,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
} from "@/components/animate-ui/components/radix/sidebar";

const navigationGroups = [
  {
    label: "Overview",
    items: [
      {
        title: "Dashboard",
        href: "/dashboard",
        icon: LayoutDashboard,
        badge: "Live",
      },
    ],
  },
  {
    label: "Content Management",
    items: [
      {
        title: "Products",
        href: "/dashboard/products",
        icon: Package,
        badge: "86",
      },
      {
        title: "Categories",
        href: "/dashboard/categories",
        icon: Tags,
        badge: "12",
      },
      {
        title: "Content blocks",
        href: "/dashboard/content",
        icon: Layers3,
        badge: "59",
      },
      {
        title: "Reviews",
        href: "/dashboard/reviews",
        icon: Star,
        badge: "14",
      },
    ],
  },
  {
    label: "Commerce",
    items: [
      {
        title: "Orders",
        href: "/dashboard/orders",
        icon: ShoppingCart,
        badge: "21",
      },
      {
        title: "Payments",
        href: "/dashboard/payments",
        icon: CreditCard,
        badge: "$48K",
      },
      {
        title: "Marketing",
        href: "/dashboard/marketing",
        icon: BadgePercent,
        badge: "7",
      },
      {
        title: "Users",
        href: "/dashboard/users",
        icon: UsersRound,
        badge: "9.4K",
      },
    ],
  },
];

export function DashboardSidebar({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <SidebarProvider defaultOpen>
      <Sidebar
        collapsible="icon"
        variant="floating"
        className="p-3"
        containerClassName="dashboard-sidebar-surface rounded-xl"
      >
        <SidebarHeader className="px-3 py-4">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="grid size-10 shrink-0 place-items-center rounded-lg bg-primary text-primary-foreground shadow-lg shadow-primary/20">
              <Boxes className="size-5" />
            </div>
            <div className="min-w-0 group-data-[collapsible=icon]:hidden">
              <Link
                href="/dashboard"
                className="block truncate font-heading text-2xl font-bold text-primary"
              >
                NutriCore
              </Link>
              <p className="truncate text-xs font-medium text-sidebar-foreground/60">
                Admin command center
              </p>
            </div>
          </div>
        </SidebarHeader>

        <SidebarSeparator />

        <SidebarContent className="px-1 py-3">
          {navigationGroups.map((group) => (
            <SidebarGroup key={group.label}>
              <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu className="gap-1.5">
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    const isActive =
                      pathname === item.href ||
                      (item.href !== "/dashboard" &&
                        pathname.startsWith(`${item.href}/`));

                    return (
                      <SidebarMenuItem key={item.href}>
                        <SidebarMenuButton
                          asChild
                          isActive={isActive}
                          tooltip={item.title}
                          size="lg"
                          className="group relative rounded-lg text-sidebar-foreground/72 transition duration-300 hover:-translate-y-0.5 hover:shadow-sm data-[active=true]:bg-primary data-[active=true]:text-primary-foreground data-[active=true]:shadow-lg data-[active=true]:shadow-primary/20"
                        >
                          <Link href={item.href}>
                            <Icon className="!size-5" />
                            <span>{item.title}</span>
                          </Link>
                        </SidebarMenuButton>
                        <SidebarMenuBadge className="rounded-full bg-sidebar-accent px-2 text-[10px] font-bold text-sidebar-accent-foreground group-has-data-[active=true]/menu-item:bg-primary-foreground/18 group-has-data-[active=true]/menu-item:text-primary-foreground">
                          {item.badge}
                        </SidebarMenuBadge>
                      </SidebarMenuItem>
                    );
                  })}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          ))}
        </SidebarContent>

        <SidebarSeparator />

        <SidebarFooter className="p-3">
          <div className="group-data-[collapsible=icon]:hidden">
            <div className="rounded-xl border border-sidebar-border bg-sidebar-accent/70 p-3">
              <div className="flex items-center gap-2 text-xs font-bold text-sidebar-accent-foreground">
                <BadgeCheck className="size-4" />
                Content health
              </div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-background">
                <div className="h-full w-[82%] rounded-full bg-primary" />
              </div>
              <p className="mt-2 text-xs text-sidebar-foreground/62">
                Product pages are 82% configured.
              </p>
            </div>
          </div>
          <SidebarGroupContent>
            <SidebarMenu className="gap-1.5">
              <SidebarMenuItem>
                <SidebarMenuButton
                  asChild
                  tooltip="Promo tools"
                  className="rounded-lg text-sidebar-foreground/70"
                >
                  <Link href="/dashboard/marketing?action=create-campaign">
                    <TicketPercent className="!size-5" />
                    <span>Promo tools</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                tooltip="Storefront"
                className="rounded-lg text-sidebar-foreground/70"
              >
                <Link href="/">
                  <Home className="!size-5" />
                  <span>Storefront</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
          </SidebarGroupContent>
        </SidebarFooter>
        <SidebarRail />
      </Sidebar>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-border/60 bg-background/82 px-4 backdrop-blur-xl md:hidden">
          <SidebarTrigger className="size-9 rounded-lg border border-border bg-card" />
          <div className="min-w-0">
            <p className="text-sm font-bold">NutriCore Admin</p>
            <p className="truncate text-xs text-muted-foreground">
              Manage content and commerce
            </p>
          </div>
        </div>
        {children}
      </div>
    </SidebarProvider>
  );
}
