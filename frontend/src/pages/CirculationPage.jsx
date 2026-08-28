import { useState } from 'react';

const initialForm = {
  itemId: '',
  patronId: 'patron-1',
  patronName: 'A. Lee',
  dueDays: 14
};

const formatDate = (isoString) => new Date(isoString).toLocaleDateString('en-ZA', { year: 'numeric', month: 'short', day: 'numeric' });

export function CirculationPage({ loans, catalog, onCheckout, onReturn, onRenew, userRole }) {
  const [form, setForm] = useState(initialForm);

  const handleCheckout = (event) => {
    event.preventDefault();
    onCheckout(form);
    setForm(initialForm);
  };

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="mb-4 text-lg font-semibold text-slate-900">Issue / return / renew</h3>
        <form onSubmit={handleCheckout} className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <label className="space-y-2 text-sm text-slate-700">
            <span>Item ID</span>
            <input value={form.itemId} onChange={(event) => setForm((current) => ({ ...current, itemId: event.target.value }))} className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2.5" required />
          </label>
          <label className="space-y-2 text-sm text-slate-700">
            <span>Patron ID</span>
            <input value={form.patronId} onChange={(event) => setForm((current) => ({ ...current, patronId: event.target.value }))} className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2.5" />
          </label>
          <label className="space-y-2 text-sm text-slate-700">
            <span>Patron name</span>
            <input value={form.patronName} onChange={(event) => setForm((current) => ({ ...current, patronName: event.target.value }))} className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2.5" />
          </label>
          <label className="space-y-2 text-sm text-slate-700">
            <span>Loan days</span>
            <input type="number" value={form.dueDays} onChange={(event) => setForm((current) => ({ ...current, dueDays: Number(event.target.value) }))} className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2.5" />
          </label>

          <div className="md:col-span-2 xl:col-span-4">
            <button type="submit" disabled={userRole === 'patron'} className="rounded-xl bg-green-600 px-4 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60">Checkout item</button>
          </div>
        </form>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="mb-4 text-lg font-semibold text-slate-900">Current loans</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-slate-600">
                <th className="pb-3 pr-4 font-medium">Title</th>
                <th className="pb-3 pr-4 font-medium">Borrower</th>
                <th className="pb-3 pr-4 font-medium">Due date</th>
                <th className="pb-3 pr-4 font-medium">Status</th>
                <th className="pb-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loans.map((loan) => (
                <tr key={loan.id} className="border-b border-slate-100 align-top">
                  <td className="py-3 pr-4 text-slate-800">{loan.itemTitle}</td>
                  <td className="py-3 pr-4 text-slate-800">{loan.patronName}</td>
                  <td className="py-3 pr-4 text-slate-600">{formatDate(loan.dueDate)}</td>
                  <td className="py-3 pr-4"><span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${loan.status === 'overdue' ? 'bg-red-100 text-red-700' : 'bg-emerald-100 text-emerald-700'}`}>{loan.status}</span></td>
                  <td className="py-3">
                    <div className="flex gap-2">
                      <button onClick={() => onReturn(loan.id)} disabled={userRole === 'patron'} className="rounded-lg bg-slate-200 px-2.5 py-2 text-xs font-medium text-slate-800 disabled:cursor-not-allowed disabled:opacity-60">Return</button>
                      <button onClick={() => onRenew(loan.id)} disabled={userRole === 'patron'} className="rounded-lg bg-green-100 px-2.5 py-2 text-xs font-medium text-green-800 disabled:cursor-not-allowed disabled:opacity-60">Renew</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
