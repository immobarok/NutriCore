"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  FolderKanban,
  Home,
  LifeBuoy,
  Settings,
  ShoppingBag,
  Users,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
} from "@/components/animate-ui/components/radix/sidebar";
import { cn } from "@/lib/utils";

const navItems = [
  { title: "Overview", href: "/dashboard", icon: Home },
  { title: "Analytics", href: "/dashboard/analytics", icon: BarChart3 },
  { title: "Orders", href: "/dashboard/orders", icon: ShoppingBag },
  { title: "Customers", href: "/dashboard/customers", icon: Users },
  { title: "Projects", href: "/dashboard/projects", icon: FolderKanban },
];

const supportItems = [
  { title: "Support", href: "/dashboard/support", icon: LifeBuoy },
  { title: "Settings", href: "/dashboard/settings", icon: Settings },
];

type DashboardLayoutProps = {
  children: React.ReactNode;
};

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const pathname = usePathname();

  return (
    <SidebarProvider>
      <Sidebar collapsible="icon" variant="sidebar">
        <SidebarHeader className="px-3 pt-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              NC
            </div>
            <div className="leading-tight">
              <p className="text-sm font-semibold text-foreground">NutriCore</p>
              <p className="text-xs text-muted-foreground">Dashboard</p>
            </div>
          </Link>
        </SidebarHeader>

        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Navigation</SidebarGroupLabel>
            <SidebarMenu>
              {navItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      asChild
                      isActive={isActive}
                      tooltip={item.title}
                    >
                      <Link href={item.href} className="gap-2">
                        <item.icon className="h-4 w-4" />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroup>

          <SidebarSeparator />

          <SidebarGroup>
            <SidebarGroupLabel>Support</SidebarGroupLabel>
            <SidebarMenu>
              {supportItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      asChild
                      isActive={isActive}
                      tooltip={item.title}
                    >
                      <Link href={item.href} className="gap-2">
                        <item.icon className="h-4 w-4" />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>

        <SidebarFooter className="px-3 pb-4">
          <div className="rounded-xl border border-border bg-secondary/40 px-3 py-3">
            <p className="text-xs font-semibold text-foreground">Team status</p>
            <p className="mt-1 text-xs text-muted-foreground">
              All systems normal. Next update in 2 days.
            </p>
          </div>
        </SidebarFooter>
      </Sidebar>

      <SidebarRail />

      <SidebarInset>
        <header className="flex h-16 items-center gap-3 border-b border-border bg-background/70 px-4 backdrop-blur">
          <SidebarTrigger />
          <div className="min-w-0">
            <p className="text-sm font-semibold text-foreground">Dashboard</p>
            <p className="text-xs text-muted-foreground">
              Track performance and manage operations
            </p>
          </div>
          <div className="ml-auto hidden items-center gap-2 md:flex">
            <div className={cn("h-2 w-2 rounded-full", "bg-emerald-500")} />
            <span className="text-xs text-muted-foreground">Live</span>
          </div>
        </header>

        <div className="flex-1 px-6 py-6">{children}</div>
      </SidebarInset>
    </SidebarProvider>
  );
}
