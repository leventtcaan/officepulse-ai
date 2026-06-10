import { Link, NavLink } from "react-router-dom";

const headerLinks = [
  { label: "Check-in", to: "/check-in" },
  { label: "Manager", to: "/manager" },
  { label: "HR Overview", to: "/hr" },
  { label: "Actions", to: "/actions" },
  { label: "Privacy", to: "/privacy" },
];

export default function Header() {
  return (
    <header className="border-b border-pulse-line bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <Link to="/" className="text-lg font-semibold text-pulse-ink">
          OfficePulse AI
        </Link>

        <nav className="hidden items-center gap-2 md:flex">
          {headerLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                [
                  "rounded-md px-3 py-2 text-sm font-medium transition",
                  isActive
                    ? "bg-pulse-mint text-pulse-green"
                    : "text-slate-600 hover:bg-slate-100 hover:text-pulse-ink",
                ].join(" ")
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
