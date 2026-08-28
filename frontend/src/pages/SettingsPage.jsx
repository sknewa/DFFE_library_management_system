import { useState } from 'react';

function BarcodeDisplay({ value }) {
  if (!value) return null;

  const bars = Array.from({ length: 38 }, (_, index) => (index % 2 === 0 || index % 5 === 0 ? 'filled' : 'empty'));

  return (
    <div className="mt-4 rounded-2xl border border-slate-300 bg-slate-50 p-4">
      <div className="flex items-center gap-[1px] overflow-hidden">
        {bars.map((state, index) => (
          <span key={`${state}-${index}`} className={`block h-12 w-[3px] ${state === 'filled' ? 'bg-slate-900' : 'bg-transparent'}`} />
        ))}
      </div>
      <div className="mt-2 text-center text-[10px] tracking-[0.25em] text-slate-700">{value}</div>
    </div>
  );
}

export function SettingsPage({ auditLog, notifications, onRequestILL, onGenerateLabel, labelPreview, catalog, userRole, illRequests }) {
  const [form, setForm] = useState({ itemTitle: '', requestType: 'interlibrary', sourceInstitution: 'ARC' });
  const [selectedItem, setSelectedItem] = useState(catalog[0]?.id || '');

  const handleSubmit = (event) => {
    event.preventDefault();
    onRequestILL(form);
    setForm({ itemTitle: '', requestType: 'interlibrary', sourceInstitution: 'ARC' });
  };

  const handleGenerate = () => {
    if (selectedItem) onGenerateLabel(selectedItem);
  };

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="mb-4 text-lg font-semibold text-slate-900">ILL request workflow</h3>
        <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-3">
          <label className="space-y-2 text-sm text-slate-700">
            <span>Item title</span>
            <input value={form.itemTitle} onChange={(event) => setForm((current) => ({ ...current, itemTitle: event.target.value }))} className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2.5" required />
          </label>
          <label className="space-y-2 text-sm text-slate-700">
            <span>Request type</span>
            <select value={form.requestType} onChange={(event) => setForm((current) => ({ ...current, requestType: event.target.value }))} className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2.5">
              <option value="branch">Intra-library</option>
              <option value="interlibrary">Inter-library</option>
            </select>
          </label>
          <label className="space-y-2 text-sm text-slate-700">
            <span>Institution</span>
            <input value={form.sourceInstitution} onChange={(event) => setForm((current) => ({ ...current, sourceInstitution: event.target.value }))} className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2.5" required />
          </label>

          <div className="md:col-span-3">
            <button type="submit" disabled={userRole === 'patron'} className="rounded-xl bg-green-600 px-4 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60">Submit ILL request</button>
          </div>
        </form>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="mb-4 text-lg font-semibold text-slate-900">Barcode & spine label generator</h3>
        <div className="grid gap-4 md:grid-cols-[1fr_auto]">
          <label className="space-y-2 text-sm text-slate-700">
            <span>Catalog item</span>
            <select value={selectedItem} onChange={(event) => setSelectedItem(event.target.value)} className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2.5">
              {catalog.map((item) => (
                <option key={item.id} value={item.id}>{item.title}</option>
              ))}
            </select>
          </label>
          <button type="button" onClick={handleGenerate} disabled={userRole === 'patron'} className="self-end rounded-xl bg-green-600 px-4 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60">Generate label</button>
        </div>

        {labelPreview ? (
          <div className="print-area mt-5 max-w-sm rounded-2xl border border-slate-300 bg-white p-4 shadow-sm">
            <div className="text-[10px] font-semibold uppercase tracking-[0.25em] text-green-700">DFFE Library Services</div>
            <div className="mt-4 space-y-1 text-sm text-slate-700">
              <div className="font-semibold text-slate-900">{labelPreview.title}</div>
              <div>{labelPreview.callNumber}</div>
              <div>Accession: {labelPreview.accessionNumber}</div>
              <div>Location: {labelPreview.location}</div>
            </div>
            <BarcodeDisplay value={labelPreview.barcode} />
            <button onClick={() => window.print()} className="mt-4 rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-700">Print label</button>
          </div>
        ) : null}
      </section>

      <section className="grid gap-6 xl:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="mb-4 text-lg font-semibold text-slate-900">Audit trail</h3>
          <div className="space-y-3">
            {auditLog.slice(0, 8).map((entry) => (
              <div key={entry.id} className="rounded-xl bg-slate-50 px-3 py-2 text-sm text-slate-700">
                <div className="font-medium text-slate-900">{entry.action}</div>
                <div>{entry.actor}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="mb-4 text-lg font-semibold text-slate-900">ILL requests</h3>
          <div className="space-y-3">
            {illRequests.map((entry) => (
              <div key={entry.id} className="rounded-xl bg-slate-50 px-3 py-2 text-sm text-slate-700">
                <div className="font-medium text-slate-900">{entry.itemTitle}</div>
                <div>{entry.requestType} · {entry.sourceInstitution}</div>
                <div className="mt-1 text-xs uppercase tracking-[0.14em] text-slate-500">{entry.status}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
