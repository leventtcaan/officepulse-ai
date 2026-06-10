export default function EmployeeCheckInPage() {
  return (
    <section className="max-w-3xl">
      <h1 className="text-3xl font-bold text-pulse-ink">Employee Check-in</h1>
      <p className="mt-4 text-slate-600">
        This page will collect lightweight signals about workload, blockers,
        communication clarity, and focus conditions.
      </p>
      <p className="mt-4 rounded-md border border-pulse-line bg-white p-4 text-sm text-slate-600">
        Privacy note: the MVP will focus on sharing controls and pattern-level
        insights instead of raw personal responses.
      </p>
    </section>
  );
}
