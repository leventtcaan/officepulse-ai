export default function ManagerDashboardPage() {
  return (
    <section className="max-w-3xl">
      <h1 className="text-3xl font-bold text-pulse-ink">Manager Dashboard</h1>
      <p className="mt-4 text-slate-600">
        This dashboard will show actionable patterns about blockers,
        communication gaps, workload imbalance, onboarding risk, and focus
        issues.
      </p>
      <p className="mt-4 rounded-md border border-pulse-line bg-white p-4 text-sm text-slate-600">
        Privacy note: managers should see trends and recommended actions, not
        raw sensitive employee data.
      </p>
    </section>
  );
}
