import { useMemo, useState } from 'react';
import { LoginPage } from './pages/LoginPage.jsx';
import { DashboardPage } from './pages/DashboardPage.jsx';
import { CatalogPage } from './pages/CatalogPage.jsx';
import { CirculationPage } from './pages/CirculationPage.jsx';
import { InventoryPage } from './pages/InventoryPage.jsx';
import { ReportsPage } from './pages/ReportsPage.jsx';
import { SettingsPage } from './pages/SettingsPage.jsx';
import { auditLogSeed, catalogSeed, illSeed, inventorySeed, loansSeed, notificationsSeed, patronsSeed, users } from './data/mockData.js';

const navigation = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'catalog', label: 'Cataloguing' },
  { id: 'circulation', label: 'Circulation' },
  { id: 'inventory', label: 'Stocktaking' },
  { id: 'reports', label: 'Reports' },
  { id: 'settings', label: 'Settings' }
];

const getInitialSession = () => {
  const saved = localStorage.getItem('dffe_demo_session');
  return saved ? JSON.parse(saved) : null;
};

const formatDate = (isoString) => new Date(isoString).toLocaleDateString('en-ZA', { year: 'numeric', month: 'short', day: 'numeric' });

const buildReportData = (catalog, loans) => {
  const totalTitles = catalog.length;
  const onLoanCount = catalog.filter((item) => item.status === 'on_loan').length;
  const availableCount = catalog.filter((item) => item.status === 'available').length;
  const overdueCount = loans.filter((loan) => loan.status === 'overdue').length;
  const activeLoans = loans.filter((loan) => loan.status === 'active').length;
  const borrowerCount = new Set(loans.map((loan) => loan.patronId)).size;

  const byType = {
    Book: catalog.filter((item) => item.type === 'Book').length,
    'Journal Report': catalog.filter((item) => item.type === 'Journal Report').length,
    'Conference Paper': catalog.filter((item) => item.type === 'Conference Paper').length,
    'Online Resource': catalog.filter((item) => item.type === 'Online Resource').length
  };

  return {
    summary: {
      totalTitles,
      onLoanCount,
      overdueCount,
      availableCount,
      activeLoans,
      borrowerCount
    },
    byType,
    borrowerStats: [
      { label: 'Books on loan', value: onLoanCount },
      { label: 'Books available', value: availableCount },
      { label: 'Overdue loans', value: overdueCount },
      { label: 'Borrowers', value: borrowerCount }
    ],
    overdues: loans.filter((loan) => loan.status === 'overdue')
  };
};

export default function App() {
  const [session, setSession] = useState(getInitialSession);
  const [catalog, setCatalog] = useState(catalogSeed);
  const [loans, setLoans] = useState(loansSeed);
  const [inventory, setInventory] = useState(inventorySeed);
  const [illRequests, setIllRequests] = useState(illSeed);
  const [notifications, setNotifications] = useState(notificationsSeed);
  const [auditLog, setAuditLog] = useState(auditLogSeed);
  const [patrons] = useState(patronsSeed);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [labelPreview, setLabelPreview] = useState(null);
  const [lastAction, setLastAction] = useState('');

  const reportData = useMemo(() => buildReportData(catalog, loans), [catalog, loans]);
  const userRole = session?.user?.role || 'patron';

  const persistSession = (nextSession) => {
    localStorage.setItem('dffe_demo_session', JSON.stringify(nextSession));
  };

  const handleLogin = (username, password) => {
    const user = users.find((entry) => entry.username === username && entry.password === password);

    if (!user) {
      throw new Error('Invalid username or password.');
    }

    const nextSession = { token: `demo-${user.id}`, user: { ...user } };
    persistSession(nextSession);
    setSession(nextSession);
    setLastAction(`Welcome ${user.fullName}.`);
  };

  const handleLogout = () => {
    localStorage.removeItem('dffe_demo_session');
    setSession(null);
    setActiveTab('dashboard');
    setLastAction('Session ended.');
  };

  const handleCreateCatalogItem = (payload) => {
    const nextItem = {
      id: `bib-${Date.now()}`,
      title: payload.title,
      type: payload.type,
      category: payload.category,
      author: payload.author || 'Unknown',
      publisher: payload.publisher || 'DFFE',
      isbn: payload.isbn || `ISBN-${Date.now()}`,
      callNumber: payload.callNumber || '000.0',
      dewey: payload.dewey || '000',
      subject: payload.subject || 'General',
      accessionNumber: `DFFE-${new Date().getFullYear()}-${String(catalog.length + 1).padStart(3, '0')}`,
      acquiredDate: new Date().toISOString().slice(0, 10),
      location: payload.location || 'Main Stacks',
      barcode: `DFFE${String(catalog.length + 101).padStart(4, '0')}`,
      status: 'available',
      notes: payload.notes || 'Added to catalog.'
    };

    setCatalog((current) => [nextItem, ...current]);
    setAuditLog((current) => [{
      id: `audit-${Date.now()}`,
      actor: session?.user?.username || 'demo_user',
      action: 'catalog_add',
      entity: nextItem.id,
      timestamp: new Date().toISOString(),
      details: `Created catalog record for ${nextItem.title}.`
    }, ...current]);
    setLastAction(`Catalogued ${nextItem.title}.`);
  };

  const handleCheckout = (payload) => {
    const item = catalog.find((entry) => entry.id === payload.itemId);
    if (!item) return;
    if (item.status === 'on_loan') {
      setLastAction('This title is already on loan.');
      return;
    }

    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + Number(payload.dueDays || 14));

    const record = {
      id: `loan-${Date.now()}`,
      itemId: item.id,
      itemTitle: item.title,
      patronId: payload.patronId || 'patron-1',
      patronName: payload.patronName || 'A. Lee',
      issuedAt: new Date().toISOString(),
      dueDate: dueDate.toISOString(),
      renewalCount: 0,
      status: 'active'
    };

    setLoans((current) => [record, ...current]);
    setCatalog((current) => current.map((entry) => entry.id === item.id ? { ...entry, status: 'on_loan' } : entry));
    setAuditLog((current) => [{
      id: `audit-${Date.now()}`,
      actor: session?.user?.username || 'demo_user',
      action: 'loan_checkout',
      entity: record.id,
      timestamp: new Date().toISOString(),
      details: `Issued ${item.title} to ${record.patronName}.`
    }, ...current]);
    setLastAction(`Checked out ${item.title} to ${record.patronName}.`);
  };

  const handleReturn = (loanId) => {
    setLoans((current) => current.map((loan) => loan.id === loanId ? { ...loan, status: 'returned' } : loan));
    const loan = loans.find((entry) => entry.id === loanId);
    if (loan) {
      setCatalog((current) => current.map((item) => item.id === loan.itemId ? { ...item, status: 'available' } : item));
    }
    setAuditLog((current) => [{
      id: `audit-${Date.now()}`,
      actor: session?.user?.username || 'demo_user',
      action: 'loan_return',
      entity: loanId,
      timestamp: new Date().toISOString(),
      details: 'Marked loan as returned.'
    }, ...current]);
    setLastAction('Loan returned successfully.');
  };

  const handleRenew = (loanId) => {
    setLoans((current) => current.map((loan) => {
      if (loan.id !== loanId) return loan;
      const updatedDueDate = new Date(loan.dueDate);
      updatedDueDate.setDate(updatedDueDate.getDate() + 7);
      return { ...loan, dueDate: updatedDueDate.toISOString(), renewalCount: loan.renewalCount + 1, status: 'active' };
    }));
    setAuditLog((current) => [{
      id: `audit-${Date.now()}`,
      actor: session?.user?.username || 'demo_user',
      action: 'loan_renew',
      entity: loanId,
      timestamp: new Date().toISOString(),
      details: 'Renewed loan by 7 days.'
    }, ...current]);
    setLastAction('Loan renewed for 7 days.');
  };

  const handleInventoryAudit = (payload) => {
    const entry = {
      id: `inv-${Date.now()}`,
      itemId: payload.itemId,
      title: catalog.find((item) => item.id === payload.itemId)?.title || payload.itemId,
      shelfCode: payload.shelfCode || 'Unknown',
      status: payload.status,
      variance: payload.status === 'Present' ? '0' : '1'
    };

    setInventory((current) => [entry, ...current]);
    setAuditLog((current) => [{
      id: `audit-${Date.now()}`,
      actor: session?.user?.username || 'demo_user',
      action: 'inventory_audit',
      entity: entry.itemId,
      timestamp: new Date().toISOString(),
      details: `Inventory status recorded as ${entry.status}.`
    }, ...current]);
    setLastAction(`Stocktake updated for ${entry.title}.`);
  };

  const handleIllRequest = (payload) => {
    const request = {
      id: `ill-${Date.now()}`,
      itemTitle: payload.itemTitle,
      requestType: payload.requestType === 'interlibrary' ? 'Inter-library' : 'Intra-library',
      sourceInstitution: payload.sourceInstitution,
      status: 'Pending',
      requestedBy: session?.user?.fullName || 'Demo user'
    };

    setIllRequests((current) => [request, ...current]);
    setNotifications((current) => [{
      id: `notify-${Date.now()}`,
      type: 'info',
      recipient: request.requestedBy,
      message: `ILL request submitted for ${request.itemTitle}.`
    }, ...current]);
    setLastAction(`Submitted ILL request for ${request.itemTitle}.`);
  };

  const handleGenerateLabel = (itemId) => {
    const item = catalog.find((entry) => entry.id === itemId);
    if (!item) return;
    setLabelPreview({
      title: item.title,
      barcode: item.barcode,
      callNumber: item.callNumber,
      accessionNumber: item.accessionNumber,
      location: item.location
    });
  };

  const downloadCsv = (rows, filename) => {
    const headers = Object.keys(rows[0] || {});
    const csv = [headers.join(','), ...rows.map((row) => headers.map((key) => `"${String(row[key] ?? '').replace(/"/g, '""')}"`).join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const renderTab = useMemo(() => {
    switch (activeTab) {
      case 'catalog':
        return (
          <CatalogPage
            catalog={catalog}
            onCreate={handleCreateCatalogItem}
            onDelete={(id) => setCatalog((current) => current.filter((item) => item.id !== id))}
            onExport={() => downloadCsv(catalog.map((item) => ({
              title: item.title,
              type: item.type,
              accessionNumber: item.accessionNumber,
              callNumber: item.callNumber,
              barcode: item.barcode,
              status: item.status
            })), 'dffe-accession-register.csv')}
            userRole={userRole}
          />
        );
      case 'circulation':
        return (
          <CirculationPage
            loans={loans}
            catalog={catalog}
            userRole={userRole}
            onCheckout={handleCheckout}
            onReturn={handleReturn}
            onRenew={handleRenew}
          />
        );
      case 'inventory':
        return (
          <InventoryPage
            inventory={inventory}
            userRole={userRole}
            onAudit={handleInventoryAudit}
            onExport={() => downloadCsv(inventory.map((item) => ({
              title: item.title,
              shelfCode: item.shelfCode,
              status: item.status,
              variance: item.variance
            })), 'dffe-stocktake-report.csv')}
          />
        );
      case 'reports':
        return (
          <ReportsPage
            reportData={reportData}
            loans={loans}
            notifications={notifications}
            onExport={downloadCsv}
            catalog={catalog}
          />
        );
      case 'settings':
        return (
          <SettingsPage
            auditLog={auditLog}
            notifications={notifications}
            catalog={catalog}
            userRole={userRole}
            labelPreview={labelPreview}
            onGenerateLabel={handleGenerateLabel}
            onRequestILL={handleIllRequest}
            illRequests={illRequests}
          />
        );
      default:
        return (
          <DashboardPage
            catalog={catalog}
            loans={loans}
            notifications={notifications}
            reportData={reportData}
          />
        );
    }
  }, [activeTab, catalog, loans, inventory, notifications, auditLog, labelPreview, illRequests, userRole, reportData]);

  if (!session) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <div className="app-shell">
      <div className="app-layout">
        <aside className="sidebar-panel">
          <div className="mb-8 flex items-center gap-3">
            <div className="brand-badge">DFFE</div>
            <div>
              <div className="text-[10px] uppercase tracking-[0.28em] text-emerald-200">Department</div>
              <div className="text-lg font-semibold text-white">Library System</div>
            </div>
          </div>

          <div className="status-card">
            <div className="text-[10px] uppercase tracking-[0.28em] text-slate-300">Logged in</div>
            <div className="mt-2 font-semibold text-white">{session.user.fullName}</div>
            <div className="text-sm text-slate-300">{session.user.role}</div>
          </div>

          <nav className="mt-6 space-y-2">
            {navigation.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`nav-button ${activeTab === item.id ? 'active' : ''}`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <button onClick={handleLogout} className="logout-button">
            Logout
          </button>
        </aside>

        <main className="main-panel">
          <header className="app-header">
            <div>
              <p className="text-[10px] uppercase tracking-[0.28em] text-emerald-700">DFFE LMS</p>
              <h1 className="mt-2 text-2xl font-bold text-slate-900">{navigation.find((item) => item.id === activeTab)?.label || 'Dashboard'}</h1>
            </div>
            <div className="date-pill">{formatDate(new Date().toISOString())}</div>
          </header>

          {lastAction ? <div className="status-banner">{lastAction}</div> : null}

          {renderTab}
        </main>
      </div>
    </div>
  );
}
