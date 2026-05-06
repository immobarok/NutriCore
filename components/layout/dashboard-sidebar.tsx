"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  LayoutDashboard,
  Library,
  Microscope,
  Package,
  ShoppingCart,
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
    title: "Shop",
    href: "/shop",
    icon: Package,
  },
  {
    title: "Cart",
    href: "/cart",
    icon: ShoppingCart,
  },
  {
    title: "Learn",
    href: "/learn",
    icon: Library,
  },
  {
    title: "Science",
    href: "/science",
    icon: Microscope,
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
        containerClassName="rounded-xl shadow-xl shadow-primary/10"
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
                        className="size-12 justify-center rounded-xl"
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
                className="size-12 justify-center rounded-xl"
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
