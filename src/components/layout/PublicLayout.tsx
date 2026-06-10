import { Outlet } from "react-router-dom";
import Header from "./Header";

export default function PublicLayout() {
  return (
    <div className="min-h-screen bg-slate-50 text-pulse-ink">
      <Header />
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:py-16">
        <Outlet />
      </main>
    </div>
  );
}
