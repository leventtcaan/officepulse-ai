import { NavLink } from "react-router-dom";

const sidebarLinks = [
  { label: "Employee Check-in", to: "/check-in" },
  { label: "Intern Check-in", to: "/intern-check-in" },
  { label: "Manager Dashboard", to: "/manager" },
  { label: "HR Overview", to: "/hr" },
  { label: "Action Center", to: "/actions" },
];

export default function Sidebar() {
  return (
    <aside className="border-b border-pulse-line bg-white px-4 py-3 md:min-h-[calc(100vh-73px)] md:w-64 md:border-b-0 md:border-r md:px-5 md:py-6">
      <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
        Workspace
      </p>

      <nav className="flex gap-2 overflow-x-auto md:flex-col md:overflow-visible">
        {sidebarLinks.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              [
                "whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium transition",
                isActive
                  ? "bg-pulse-green text-white"
                  : "text-slate-600 hover:bg-pulse-mint hover:text-pulse-ink",
              ].join(" ")
            }
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
