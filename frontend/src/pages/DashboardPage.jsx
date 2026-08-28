const getStatusBadge = (status) => {
  const base = 'inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium';
  if (status === 'overdue') return `${base} bg-red-100 text-red-700`;
  if (status === 'active') return `${base} bg-emerald-100 text-emerald-700`;
  return `${base} bg-slate-200 text-slate-700`;
};

const formatDate = (isoString) => new Date(isoString).toLocaleDateString('en-ZA', { year: 'numeric', month: 'short', day: 'numeric' });

export function DashboardPage({ catalog, loans, notifications, reportData }) {
  const summary = reportData?.summary || {};
  const byType = reportData?.byType || {};
  const totalTypeCount = Object.values(byType).reduce((sum, value) => sum + Number(value || 0), 0) || 1;

  return (
    <div className="space-y-6">
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-emerald-200 bg-gradient-to-br from-green-50 to-emerald-100 p-5">
          <div className="text-sm text-emerald-700">Total titles</div>
          <div className="mt-2 text-3xl font-bold text-slate-900">{summary.totalTitles || 0}</div>
        </div>
        <div className="rounded-2xl border border-sky-200 bg-gradient-to-br from-sky-50 to-cyan-100 p-5">
          <div className="text-sm text-sky-700">On loan</div>
          <div className="mt-2 text-3xl font-bold text-slate-900">{summary.onLoanCount || 0}</div>
        </div>
        <div className="rounded-2xl border border-amber-200 bg-gradient-to-br from-amber-50 to-yellow-100 p-5">
          <div className="text-sm text-amber-700">Overdue</div>
          <div className="mt-2 text-3xl font-bold text-slate-900">{summary.overdueCount || 0}</div>
        </div>
        <div className="rounded-2xl border border-violet-200 bg-gradient-to-br from-violet-50 to-purple-100 p-5">
          <div className="text-sm text-violet-700">Borrowers</div>
          <div className="mt-2 text-3xl font-bold text-slate-900">{summary.borrowerCount || 0}</div>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="mb-4 text-lg font-semibold text-slate-900">Collection profile</h3>
          <div className="space-y-4">
            {Object.entries(byType).map(([key, value]) => (
              <div key={key} className="grid grid-cols-[120px_1fr_32px] items-center gap-3 text-sm">
                <span className="text-slate-600">{key}</span>
                <div className="h-2.5 overflow-hidden rounded-full bg-slate-200">
                  <div className="h-full rounded-full bg-gradient-to-r from-green-500 to-emerald-600" style={{ width: `${((Number(value) || 0) / totalTypeCount) * 100}%` }} />
                </div>
                <span className="text-right font-medium text-slate-700">{value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="mb-4 text-lg font-semibold text-slate-900">Reminder queue</h3>
          <div className="space-y-3">
            {notifications.slice(0, 5).map((notification) => (
              <div key={notification.id} className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2 text-sm">
                <span className="text-slate-700">{notification.message}</span>
                <span className="rounded-full bg-slate-200 px-2 py-1 text-[10px] uppercase tracking-[0.12em] text-slate-700">{notification.type}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="mb-4 text-lg font-semibold text-slate-900">Current loan activity</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-slate-600">
                <th className="pb-3 pr-4 font-medium">Title</th>
                <th className="pb-3 pr-4 font-medium">Borrower</th>
                <th className="pb-3 pr-4 font-medium">Due date</th>
                <th className="pb-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {loans.slice(0, 6).map((loan) => (
                <tr key={loan.id} className="border-b border-slate-100 align-top">
                  <td className="py-3 pr-4 text-slate-800">{loan.itemTitle}</td>
                  <td className="py-3 pr-4 text-slate-800">{loan.patronName}</td>
                  <td className="py-3 pr-4 text-slate-600">{formatDate(loan.dueDate)}</td>
                  <td className="py-3"><span className={getStatusBadge(loan.status)}>{loan.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
