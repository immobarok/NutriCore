import localFont from "next/font/local";
import { DashboardSidebar } from "@/components/layout/dashboard-sidebar";
import { Toaster } from "@/components/ui/sonner";

const chicAvenue = localFont({
  src: "../../font/ChicAvenue-Regular.otf",
  display: "swap",
});

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="dashboard-root">
      <style dangerouslySetInnerHTML={{ __html: `
        .dashboard-root {
          --font-heading: ${chicAvenue.style.fontFamily}, Arial, Helvetica, sans-serif !important;
        }
        /* Force apply to all headings within the dashboard scope */
        .dashboard-root h1, 
        .dashboard-root h2, 
        .dashboard-root h3, 
        .dashboard-root h4, 
        .dashboard-root h5, 
        .dashboard-root h6,
        .dashboard-root .font-heading {
          font-family: var(--font-heading) !important;
        }
      ` }} />
      <DashboardSidebar>
        <main className="dashboard-shell min-h-svh flex-1 p-4 md:p-7 rounded-xl">
          {children}
        </main>
      </DashboardSidebar>
      <Toaster richColors position="top-right" />
    </div>
  );
}
