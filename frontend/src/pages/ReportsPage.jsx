const formatDate = (isoString) => new Date(isoString).toLocaleDateString('en-ZA', { year: 'numeric', month: 'short', day: 'numeric' });

export function ReportsPage({ reportData, loans, notifications, onExport, catalog }) {
  const summary = reportData?.summary || {};
  const borrowerStats = reportData?.borrowerStats || [];

  const exportBooksOnLoan = () => {
    onExport(
      loans.map((loan) => ({ title: loan.itemTitle, borrower: loan.patronName, dueDate: formatDate(loan.dueDate), status: loan.status })),
      'dffe-books-on-loan.csv'
    );
  };

  const exportBorrowerStats = () => {
    onExport(
      catalog.map((item) => ({ title: item.title, type: item.type, status: item.status, accessionNumber: item.accessionNumber })),
      'dffe-borrower-statistics.csv'
    );
  };

  return (
    <div className="space-y-6">
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="text-sm text-slate-500">Books on loan</div>
          <div className="mt-2 text-3xl font-bold text-slate-900">{summary.onLoanCount || 0}</div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="text-sm text-slate-500">Overdue items</div>
          <div className="mt-2 text-3xl font-bold text-slate-900">{summary.overdueCount || 0}</div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="text-sm text-slate-500">Active loans</div>
          <div className="mt-2 text-3xl font-bold text-slate-900">{summary.activeLoans || 0}</div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="text-sm text-slate-500">Borrowers</div>
          <div className="mt-2 text-3xl font-bold text-slate-900">{summary.borrowerCount || 0}</div>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-lg font-semibold text-slate-900">Borrower statistics</h3>
            <button onClick={exportBorrowerStats} className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-700">CSV export</button>
          </div>
          <div className="space-y-3">
            {borrowerStats.map((stat) => (
              <div key={stat.label} className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2 text-sm">
                <span className="text-slate-700">{stat.label}</span>
                <span className="font-semibold text-slate-900">{stat.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-lg font-semibold text-slate-900">Notification dispatch</h3>
            <button onClick={exportBooksOnLoan} className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-700">Books on loan</button>
          </div>
          <div className="space-y-3">
            {notifications.map((note) => (
              <div key={note.id} className="rounded-xl bg-slate-50 px-3 py-2 text-sm text-slate-700">
                {note.message}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="mb-4 text-lg font-semibold text-slate-900">Overdue books</h3>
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
              {loans.filter((loan) => loan.status === 'overdue').map((loan) => (
                <tr key={loan.id} className="border-b border-slate-100 align-top">
                  <td className="py-3 pr-4 text-slate-800">{loan.itemTitle}</td>
                  <td className="py-3 pr-4 text-slate-800">{loan.patronName}</td>
                  <td className="py-3 pr-4 text-slate-600">{formatDate(loan.dueDate)}</td>
                  <td className="py-3"><span className="inline-flex rounded-full bg-red-100 px-2.5 py-1 text-xs font-medium text-red-700">{loan.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
