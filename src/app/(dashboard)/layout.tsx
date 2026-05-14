import Sidebar from "@/components/Sidebar";
import PlatformBackground from "@/components/PlatformBackground";
import { Suspense } from "react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-transparent relative overflow-hidden">
      {/* Dynamic Platform Background (Instagram, Facebook, etc) */}
      <Suspense fallback={null}>
        <PlatformBackground />
      </Suspense>

      {/* Dashboard Default Animated Background */}
      <div className="fixed inset-0 pointer-events-none z-[-2] overflow-hidden">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-primary/10 blur-[120px] rounded-full animate-pulse" style={{ animationDuration: '8s' }} />
        <div className="absolute bottom-[-10%] left-[20%] w-[600px] h-[600px] bg-secondary/10 blur-[150px] rounded-full animate-pulse" style={{ animationDuration: '12s' }} />
        <div className="absolute top-[40%] left-[-10%] w-[400px] h-[400px] bg-primary/5 blur-[100px] rounded-full animate-pulse" style={{ animationDuration: '10s' }} />
      </div>

      <Sidebar />
      <div className="md:pl-64 flex flex-col min-h-screen relative z-10">
        <main className="flex-1 p-6 md:p-8 pt-20 md:pt-8 w-full max-w-7xl mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
