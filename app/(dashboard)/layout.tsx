import { DashboardSidebar } from "@/components/layout/dashboard-sidebar";
import { Toaster } from "@/components/ui/sonner";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <DashboardSidebar>
        <main className="dashboard-shell min-h-svh flex-1 p-4 md:p-7 rounded-xl">
          {children}
        </main>
      </DashboardSidebar>
      <Toaster richColors position="top-right" />
    </>
  );
}
