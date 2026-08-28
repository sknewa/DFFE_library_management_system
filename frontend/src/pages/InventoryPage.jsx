import { useState } from 'react';

export function InventoryPage({ inventory, onAudit, onExport, userRole }) {
  const [form, setForm] = useState({ itemId: '', status: 'Present', shelfCode: '' });

  const handleSubmit = (event) => {
    event.preventDefault();
    onAudit(form);
    setForm({ itemId: '', status: 'Present', shelfCode: '' });
  };

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-slate-900">Stocktaking & variance review</h3>
          <button className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-700" onClick={onExport}>Export report</button>
        </div>

        <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-3">
          <label className="space-y-2 text-sm text-slate-700">
            <span>Item ID</span>
            <input value={form.itemId} onChange={(event) => setForm((current) => ({ ...current, itemId: event.target.value }))} className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2.5" required />
          </label>
          <label className="space-y-2 text-sm text-slate-700">
            <span>Shelf code</span>
            <input value={form.shelfCode} onChange={(event) => setForm((current) => ({ ...current, shelfCode: event.target.value }))} className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2.5" />
          </label>
          <label className="space-y-2 text-sm text-slate-700">
            <span>Status</span>
            <select value={form.status} onChange={(event) => setForm((current) => ({ ...current, status: event.target.value }))} className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2.5">
              <option>Present</option>
              <option>Missing</option>
              <option>Misplaced</option>
              <option>Damaged</option>
            </select>
          </label>

          <div className="md:col-span-3">
            <button type="submit" disabled={userRole === 'patron'} className="rounded-xl bg-green-600 px-4 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60">Record audit result</button>
          </div>
        </form>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="mb-4 text-lg font-semibold text-slate-900">Variance register</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-slate-600">
                <th className="pb-3 pr-4 font-medium">Title</th>
                <th className="pb-3 pr-4 font-medium">Shelf code</th>
                <th className="pb-3 pr-4 font-medium">Status</th>
                <th className="pb-3 font-medium">Variance</th>
              </tr>
            </thead>
            <tbody>
              {inventory.map((entry) => (
                <tr key={entry.id} className="border-b border-slate-100 align-top">
                  <td className="py-3 pr-4 text-slate-800">{entry.title}</td>
                  <td className="py-3 pr-4 text-slate-700">{entry.shelfCode}</td>
                  <td className="py-3 pr-4"><span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${entry.status === 'Present' ? 'bg-emerald-100 text-emerald-700' : entry.status === 'Missing' ? 'bg-red-100 text-red-700' : entry.status === 'Damaged' ? 'bg-amber-100 text-amber-700' : 'bg-purple-100 text-purple-700'}`}>{entry.status}</span></td>
                  <td className="py-3 text-slate-700">{entry.variance}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
