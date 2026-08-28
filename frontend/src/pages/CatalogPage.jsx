import { useState } from 'react';

const initialForm = {
  title: '',
  type: 'Book',
  category: 'Book',
  author: '',
  publisher: 'DFFE',
  isbn: '',
  callNumber: '',
  dewey: '',
  subject: '',
  location: '',
  notes: ''
};

export function CatalogPage({ catalog, onCreate, onDelete, onExport, userRole }) {
  const [form, setForm] = useState(initialForm);

  const updateField = (field, value) => setForm((previous) => ({ ...previous, [field]: value }));

  const handleSubmit = (event) => {
    event.preventDefault();
    onCreate(form);
    setForm(initialForm);
  };

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-slate-900">Cataloguing & metadata</h3>
          <button className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-700" onClick={onExport}>Export register</button>
        </div>

        <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          <label className="space-y-2 text-sm text-slate-700">
            <span>Title</span>
            <input value={form.title} onChange={(event) => updateField('title', event.target.value)} required className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2.5 outline-none focus:border-green-500" />
          </label>
          <label className="space-y-2 text-sm text-slate-700">
            <span>Type</span>
            <select value={form.type} onChange={(event) => updateField('type', event.target.value)} className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2.5 outline-none focus:border-green-500">
              <option>Book</option>
              <option>Journal Report</option>
              <option>Conference Paper</option>
              <option>Online Resource</option>
            </select>
          </label>
          <label className="space-y-2 text-sm text-slate-700">
            <span>Category</span>
            <select value={form.category} onChange={(event) => updateField('category', event.target.value)} className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2.5 outline-none focus:border-green-500">
              <option>Book</option>
              <option>Journal Report</option>
              <option>Conference Paper</option>
              <option>Online Resource</option>
            </select>
          </label>
          <label className="space-y-2 text-sm text-slate-700">
            <span>Author</span>
            <input value={form.author} onChange={(event) => updateField('author', event.target.value)} className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2.5 outline-none focus:border-green-500" />
          </label>
          <label className="space-y-2 text-sm text-slate-700">
            <span>Publisher</span>
            <input value={form.publisher} onChange={(event) => updateField('publisher', event.target.value)} className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2.5 outline-none focus:border-green-500" />
          </label>
          <label className="space-y-2 text-sm text-slate-700">
            <span>ISBN</span>
            <input value={form.isbn} onChange={(event) => updateField('isbn', event.target.value)} className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2.5 outline-none focus:border-green-500" />
          </label>
          <label className="space-y-2 text-sm text-slate-700">
            <span>Call number</span>
            <input value={form.callNumber} onChange={(event) => updateField('callNumber', event.target.value)} className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2.5 outline-none focus:border-green-500" />
          </label>
          <label className="space-y-2 text-sm text-slate-700">
            <span>Dewey</span>
            <input value={form.dewey} onChange={(event) => updateField('dewey', event.target.value)} className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2.5 outline-none focus:border-green-500" />
          </label>
          <label className="space-y-2 text-sm text-slate-700">
            <span>Subject</span>
            <input value={form.subject} onChange={(event) => updateField('subject', event.target.value)} className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2.5 outline-none focus:border-green-500" />
          </label>
          <label className="space-y-2 text-sm text-slate-700 md:col-span-2 xl:col-span-1">
            <span>Location</span>
            <input value={form.location} onChange={(event) => updateField('location', event.target.value)} className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2.5 outline-none focus:border-green-500" />
          </label>
          <label className="space-y-2 text-sm text-slate-700 md:col-span-2 xl:col-span-3">
            <span>Notes</span>
            <textarea value={form.notes} onChange={(event) => updateField('notes', event.target.value)} className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2.5 outline-none focus:border-green-500" rows="3" />
          </label>

          <div className="md:col-span-2 xl:col-span-3">
            <button type="submit" disabled={userRole === 'patron'} className="rounded-xl bg-green-600 px-4 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60">
              Add catalog record
            </button>
          </div>
        </form>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="mb-4 text-lg font-semibold text-slate-900">Accession register</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-slate-600">
                <th className="pb-3 pr-4 font-medium">Accession</th>
                <th className="pb-3 pr-4 font-medium">Title</th>
                <th className="pb-3 pr-4 font-medium">Type</th>
                <th className="pb-3 pr-4 font-medium">Call number</th>
                <th className="pb-3 pr-4 font-medium">Status</th>
                <th className="pb-3 font-medium">Delete</th>
              </tr>
            </thead>
            <tbody>
              {catalog.map((item) => (
                <tr key={item.id} className="border-b border-slate-100 align-top">
                  <td className="py-3 pr-4 text-slate-800">{item.accessionNumber}</td>
                  <td className="py-3 pr-4 text-slate-800">{item.title}</td>
                  <td className="py-3 pr-4 text-slate-700">{item.type}</td>
                  <td className="py-3 pr-4 text-slate-700">{item.callNumber}</td>
                  <td className="py-3 pr-4"><span className="inline-flex rounded-full bg-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700">{item.status}</span></td>
                  <td className="py-3">
                    <button disabled={userRole === 'patron'} onClick={() => onDelete(item.id)} className="rounded-lg bg-red-50 px-2.5 py-2 text-xs font-medium text-red-700 disabled:cursor-not-allowed disabled:opacity-60">Delete</button>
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
