"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BadgePercent,
  CreditCard,
  Home,
  Layers3,
  LayoutDashboard,
  Package,
  ShoppingCart,
  Star,
  Tags,
  UsersRound,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from "@/components/animate-ui/components/radix/sidebar";

const dashboardLinks = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Products",
    href: "/dashboard/products",
    icon: Package,
  },
  {
    title: "Categories",
    href: "/dashboard/categories",
    icon: Tags,
  },
  {
    title: "Orders",
    href: "/dashboard/orders",
    icon: ShoppingCart,
  },
  {
    title: "Users",
    href: "/dashboard/users",
    icon: UsersRound,
  },
  {
    title: "Reviews",
    href: "/dashboard/reviews",
    icon: Star,
  },
  {
    title: "Marketing",
    href: "/dashboard/marketing",
    icon: BadgePercent,
  },
  {
    title: "Payments",
    href: "/dashboard/payments",
    icon: CreditCard,
  },
  {
    title: "Content",
    href: "/dashboard/content",
    icon: Layers3,
  },
];

export function DashboardSidebar({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <SidebarProvider open={false} onOpenChange={() => {}}>
      <Sidebar
        collapsible="icon"
        variant="floating"
        className="left-4 top-1/2 h-[78svh] -translate-y-1/2 p-1.5"
        containerClassName="dashboard-sidebar-surface rounded-2xl"
      >
        <div className="py-3" />
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupContent>
              <SidebarMenu className="gap-3">
                {dashboardLinks.map((item) => {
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
                        className="relative size-12 justify-center rounded-xl text-sidebar-foreground/65 transition duration-300 hover:-translate-y-0.5 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground data-[active=true]:bg-primary data-[active=true]:text-primary-foreground data-[active=true]:shadow-lg data-[active=true]:shadow-primary/25"
                      >
                        <Link href={item.href} aria-label={item.title}>
                          <Icon className="!size-6" />
                          <span className="sr-only">{item.title}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <SidebarMenu className="gap-3">
            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                className="size-12 justify-center rounded-xl text-sidebar-foreground/65 transition duration-300 hover:-translate-y-0.5 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              >
                <Link href="/" aria-label="Home">
                  <Home className="!size-6" />
                  <span className="sr-only">Home</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      {children}
    </SidebarProvider>
  );
}
