import { Link } from "react-router-dom";

export default function LandingPage() {
  return (
    <section className="max-w-3xl">
      <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-pulse-green">
        Privacy-first workplace intelligence
      </p>
      <h1 className="text-4xl font-bold tracking-normal text-pulse-ink sm:text-5xl">
        OfficePulse AI
      </h1>
      <p className="mt-5 text-lg leading-8 text-slate-600">
        A privacy-first platform for detecting workplace friction, blockers,
        communication gaps, onboarding risks, and focus issues — without turning
        employee feedback into surveillance.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link
          to="/check-in"
          className="rounded-md bg-pulse-green px-5 py-3 text-center text-sm font-semibold text-white hover:bg-pulse-ink"
        >
          Try Employee Check-in
        </Link>
        <Link
          to="/manager"
          className="rounded-md border border-pulse-line bg-white px-5 py-3 text-center text-sm font-semibold text-pulse-ink hover:bg-pulse-mint"
        >
          View Manager Dashboard
        </Link>
      </div>
    </section>
  );
}
