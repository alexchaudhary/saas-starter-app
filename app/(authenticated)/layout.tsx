// Temporary comment out context components to fix build errors
// import Navbar from "@/components/Navbar";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Fallback layout header without crashing project build router */}
      <header className="border-b bg-card p-4 flex items-center justify-between">
        <span className="font-bold text-lg text-primary">Todo Master Dashboard</span>
      </header>
      <main className="flex-1 p-6">{children}</main>
    </div>
  );
}
