import { useState } from 'react';

const demoAccounts = [
  { username: 'dffe_admin1', password: 'DFFE_Admin_2025!', label: 'Admin User 1' },
  { username: 'dffe_admin2', password: 'DFFE_Admin_2026!', label: 'Admin User 2' },
  { username: 'patron_lee', password: 'Patron@DFFE321', label: 'Patron Demo' }
];

export function LoginPage({ onLogin }) {
  const [username, setUsername] = useState('dffe_admin1');
  const [password, setPassword] = useState('DFFE_Admin_2025!');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setLoading(true);
    setError('');

    try {
      onLogin(username, password);
    } catch (loginError) {
      setError(loginError.message || 'Login failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top,_rgba(34,197,94,0.18),_transparent_28%),linear-gradient(180deg,#0f172a_0%,#111827_100%)] p-5">
      <div className="w-full max-w-5xl overflow-hidden rounded-[28px] border border-slate-700 bg-slate-900 shadow-[0_30px_80px_rgba(15,23,42,0.55)]">
        <div className="grid lg:grid-cols-[1.2fr_1fr]">
          <div className="bg-gradient-to-br from-green-600 to-emerald-800 p-8 text-white lg:p-12">
            <div className="mb-6 inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em]">DFFE</div>
            <h1 className="text-4xl font-bold leading-tight">Library Management System</h1>
            <p className="mt-4 max-w-md text-base text-green-50/80">
              Department of Forestry, Fisheries and the Environment<br />
              Digital catalogue, circulation, stocktaking, and reporting platform.
            </p>

            <div className="mt-8 rounded-2xl border border-white/15 bg-white/5 p-4 backdrop-blur-sm">
              <div className="text-xs uppercase tracking-[0.2em] text-green-100">Demo access</div>
              <div className="mt-4 space-y-2">
                {demoAccounts.map((account) => (
                  <button
                    key={account.username}
                    type="button"
                    onClick={() => {
                      setUsername(account.username);
                      setPassword(account.password);
                    }}
                    className="flex w-full items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-left text-sm text-white hover:bg-white/10"
                  >
                    <span>{account.label}</span>
                    <span className="text-xs text-green-100">{account.username}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="p-8 lg:p-12">
            <div className="mb-6">
              <div className="text-xs uppercase tracking-[0.2em] text-slate-500">Sign in</div>
              <h2 className="mt-2 text-2xl font-bold text-slate-900">Secure access</h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">Username</label>
                <input
                  value={username}
                  onChange={(event) => setUsername(event.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-base outline-none ring-0 transition focus:border-green-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-base outline-none ring-0 transition focus:border-green-500"
                />
              </div>

              {error ? <div className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{error}</div> : null}

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-green-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-green-700 disabled:opacity-60"
              >
                {loading ? 'Signing in...' : 'Login to DFFE LMS'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
