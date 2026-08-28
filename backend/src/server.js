import express from 'express';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import morgan from 'morgan';

import { seedAuditLog, seedCatalog, seedInventory, seedLoans, seedNotifications, seedRequests, seedUsers } from './data/seedData.js';
import { authMiddleware, requireRoles } from './middleware/auth.js';

const app = express();
const PORT = process.env.PORT || 4000;
const JWT_SECRET = process.env.JWT_SECRET || 'dffe-dev-secret';

const usersDb = structuredClone(seedUsers);
const catalogDb = structuredClone(seedCatalog);
const loansDb = structuredClone(seedLoans);
const inventoryDb = structuredClone(seedInventory);
const requestsDb = structuredClone(seedRequests);
const notificationsDb = structuredClone(seedNotifications);
const auditLogDb = structuredClone(seedAuditLog);

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

const createToken = (user) => jwt.sign({ username: user.username, role: user.role }, JWT_SECRET, { expiresIn: '8h' });

const logAudit = (actor, action, entity, details) => {
  auditLogDb.unshift({
    id: `audit-${Date.now()}-${Math.random().toString(16).slice(2, 8)}`,
    actor,
    action,
    entity,
    timestamp: new Date().toISOString(),
    details
  });
};

const buildReportPayload = () => {
  const itemsOnLoan = catalogDb.filter((item) => item.status === 'on_loan').length;
  const overdueCount = loansDb.filter((loan) => loan.status === 'overdue').length;
  const totalBorrowers = [...new Set(loansDb.map((loan) => loan.patronId))].length;
  const borrowedByType = {
    Book: catalogDb.filter((item) => item.type === 'Book').length,
    'Journal Report': catalogDb.filter((item) => item.type === 'Journal Report').length,
    'Conference Paper': catalogDb.filter((item) => item.type === 'Conference Paper').length,
    'Digital Resource': catalogDb.filter((item) => item.type === 'Digital Resource').length
  };

  return {
    summary: {
      totalItems: catalogDb.length,
      itemsOnLoan,
      overdueCount,
      totalBorrowers,
      activeLoans: loansDb.filter((loan) => loan.status !== 'returned').length
    },
    collectionByType: borrowedByType,
    borrowerStats: [
      { label: 'Active borrowers', value: totalBorrowers },
      { label: 'Available titles', value: catalogDb.filter((item) => item.status === 'available').length },
      { label: 'Overdue resources', value: overdueCount },
      { label: 'Digital resources', value: catalogDb.filter((item) => item.type === 'Digital Resource').length }
    ],
    reminders: notificationsDb.map((note) => ({ ...note }))
  };
};

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'dffe-library-api', timestamp: new Date().toISOString() });
});

app.post('/api/auth/login', async (req, res) => {
  const { username, password } = req.body || {};

  if (!username || !password) {
    return res.status(400).json({ message: 'Username and password are required.' });
  }

  const user = usersDb.find((entry) => entry.username === username);

  if (!user) {
    return res.status(401).json({ message: 'Invalid username or password.' });
  }

  const passwordMatches = await bcrypt.compare(password, user.passwordHash);

  if (!passwordMatches) {
    return res.status(401).json({ message: 'Invalid username or password.' });
  }

  const token = createToken(user);

  logAudit(user.username, 'login', 'auth', 'User successfully authenticated.');

  return res.json({
    token,
    user: {
      id: user.id,
      username: user.username,
      fullName: user.fullName,
      role: user.role,
      email: user.email,
      department: user.department
    }
  });
});

app.get('/api/auth/me', authMiddleware(usersDb), (req, res) => {
  res.json({ user: req.user });
});

app.get('/api/catalog', authMiddleware(usersDb), (req, res) => {
  res.json({ catalog: catalogDb, count: catalogDb.length });
});

app.post('/api/catalog', authMiddleware(usersDb), requireRoles('admin', 'library_staff'), (req, res) => {
  const { title, type, category, author, publisher, isbn, callNumber, dewey, subject, location, notes } = req.body || {};

  if (!title || !type || !category) {
    return res.status(400).json({ message: 'Title, type, and category are required.' });
  }

  const accessionNumber = `DFFE-${new Date().getFullYear()}-${String(catalogDb.length + 1).padStart(3, '0')}`;
  const nextItem = {
    id: `bib-${Date.now()}`,
    title,
    type,
    category,
    author: author || 'Unknown',
    publisher: publisher || 'DFFE',
    isbn: isbn || `ISBN-${Date.now()}`,
    callNumber: callNumber || `${dewey || '000'} ${title.slice(0, 3).toUpperCase()}`,
    dewey: dewey || '000',
    subject: subject || 'General',
    accessionNumber,
    acquiredOn: new Date().toISOString().slice(0, 10),
    location: location || 'Main Stacks',
    barcode: `DFFE${String(catalogDb.length + 1).padStart(4, '0')}`,
    status: 'available',
    notes: notes || 'Added via cataloging workflow.'
  };

  catalogDb.unshift(nextItem);
  logAudit(req.user.username, 'catalog_create', nextItem.id, `Created new item ${nextItem.title}.`);

  return res.status(201).json({ message: 'Catalog entry created.', item: nextItem });
});

app.put('/api/catalog/:id', authMiddleware(usersDb), requireRoles('admin', 'library_staff'), (req, res) => {
  const itemIndex = catalogDb.findIndex((entry) => entry.id === req.params.id);

  if (itemIndex === -1) {
    return res.status(404).json({ message: 'Catalog item not found.' });
  }

  catalogDb[itemIndex] = { ...catalogDb[itemIndex], ...req.body };
  logAudit(req.user.username, 'catalog_update', req.params.id, 'Catalog entry updated.');

  return res.json({ message: 'Catalog item updated.', item: catalogDb[itemIndex] });
});

app.delete('/api/catalog/:id', authMiddleware(usersDb), requireRoles('admin'), (req, res) => {
  const itemIndex = catalogDb.findIndex((entry) => entry.id === req.params.id);

  if (itemIndex === -1) {
    return res.status(404).json({ message: 'Catalog item not found.' });
  }

  const [removedItem] = catalogDb.splice(itemIndex, 1);
  logAudit(req.user.username, 'catalog_delete', req.params.id, `Removed item ${removedItem.title}.`);

  return res.json({ message: 'Catalog item deleted.', item: removedItem });
});

app.get('/api/accession', authMiddleware(usersDb), (req, res) => {
  const sorted = [...catalogDb].sort((a, b) => new Date(b.acquiredOn) - new Date(a.acquiredOn));
  res.json({ accessionRegister: sorted });
});

app.get('/api/labels/:itemId', authMiddleware(usersDb), (req, res) => {
  const item = catalogDb.find((entry) => entry.id === req.params.itemId);

  if (!item) {
    return res.status(404).json({ message: 'Catalog item not found.' });
  }

  const label = {
    title: item.title,
    barcode: item.barcode,
    callNumber: item.callNumber,
    accessionNumber: item.accessionNumber,
    location: item.location,
    titleText: `${item.title} | ${item.callNumber}`
  };

  return res.json({ label });
});

app.get('/api/circulation', authMiddleware(usersDb), (req, res) => {
  const activeLoans = loansDb.filter((loan) => loan.status !== 'returned');
  return res.json({ loans: activeLoans, count: activeLoans.length });
});

app.post('/api/circulation/checkout', authMiddleware(usersDb), requireRoles('admin', 'library_staff'), (req, res) => {
  const { itemId, patronId, patronName, dueDays = 14 } = req.body || {};
  const item = catalogDb.find((entry) => entry.id === itemId);

  if (!item) return res.status(404).json({ message: 'Item not found.' });
  if (item.status === 'on_loan') return res.status(400).json({ message: 'This item is already on loan.' });

  const dueDate = new Date();
  dueDate.setDate(dueDate.getDate() + Number(dueDays));

  const loan = {
    id: `loan-${Date.now()}`,
    itemId: item.id,
    patronId: patronId || 'patron-1',
    patronName: patronName || 'A. Lee',
    itemTitle: item.title,
    issuedAt: new Date().toISOString(),
    dueDate: dueDate.toISOString(),
    renewalCount: 0,
    status: 'active'
  };

  loansDb.unshift(loan);
  item.status = 'on_loan';
  logAudit(req.user.username, 'loan_checkout', item.id, `Issued ${item.title} to ${loan.patronName}.`);

  return res.status(201).json({ message: 'Checkout successful.', loan });
});

app.post('/api/circulation/return', authMiddleware(usersDb), requireRoles('admin', 'library_staff'), (req, res) => {
  const { loanId } = req.body || {};
  const loan = loansDb.find((entry) => entry.id === loanId);

  if (!loan) return res.status(404).json({ message: 'Loan record not found.' });

  const item = catalogDb.find((entry) => entry.id === loan.itemId);
  if (item) item.status = 'available';

  loan.status = 'returned';
  logAudit(req.user.username, 'loan_return', loan.itemId, `Returned ${loan.itemTitle}.`);

  return res.json({ message: 'Item returned successfully.', loan });
});

app.post('/api/circulation/renew', authMiddleware(usersDb), requireRoles('admin', 'library_staff'), (req, res) => {
  const { loanId } = req.body || {};
  const loan = loansDb.find((entry) => entry.id === loanId);

  if (!loan) return res.status(404).json({ message: 'Loan record not found.' });

  const nextDate = new Date(loan.dueDate);
  nextDate.setDate(nextDate.getDate() + 7);
  loan.dueDate = nextDate.toISOString();
  loan.renewalCount += 1;
  loan.status = 'active';
  logAudit(req.user.username, 'loan_renew', loan.itemId, `Renewed ${loan.itemTitle} for 7 days.`);

  return res.json({ message: 'Loan renewed successfully.', loan });
});

app.get('/api/ill', authMiddleware(usersDb), (req, res) => {
  res.json({ requests: requestsDb });
});

app.post('/api/ill/request', authMiddleware(usersDb), requireRoles('admin', 'library_staff', 'patron'), (req, res) => {
  const { itemTitle, requestType, sourceInstitution } = req.body || {};

  if (!itemTitle || !requestType || !sourceInstitution) {
    return res.status(400).json({ message: 'Item title, request type, and institution are required.' });
  }

  const request = {
    id: `ill-${Date.now()}`,
    itemTitle,
    requestType,
    sourceInstitution,
    status: 'pending',
    requestedBy: req.user.fullName || req.user.username
  };

  requestsDb.unshift(request);
  logAudit(req.user.username, 'ill_request', request.id, `Requested ${itemTitle} from ${sourceInstitution}.`);

  return res.status(201).json({ message: 'Inter-library request created.', request });
});

app.get('/api/inventory', authMiddleware(usersDb), (req, res) => {
  const aggregated = inventoryDb.map((entry) => {
    const item = catalogDb.find((listItem) => listItem.id === entry.itemId);
    return {
      ...entry,
      title: item ? item.title : 'Unknown title',
      location: item ? item.location : 'N/A'
    };
  });

  res.json({ inventory: aggregated, varianceReport: {
    missing: aggregated.filter((item) => item.status === 'Missing').length,
    misplaced: aggregated.filter((item) => item.status === 'Misplaced').length,
    present: aggregated.filter((item) => item.status === 'Present').length,
    damaged: aggregated.filter((item) => item.status === 'Damaged').length
  } });
});

app.post('/api/inventory/audit', authMiddleware(usersDb), requireRoles('admin', 'library_staff'), (req, res) => {
  const { itemId, status, shelfCode } = req.body || {};

  if (!itemId || !status) {
    return res.status(400).json({ message: 'Item ID and status are required.' });
  }

  const entry = inventoryDb.find((record) => record.itemId === itemId) || {
    id: `inv-${Date.now()}`,
    itemId,
    shelfCode: shelfCode || 'Unknown',
    status: 'Present',
    variance: '0',
    updatedAt: new Date().toISOString().slice(0, 10)
  };

  entry.status = status;
  entry.shelfCode = shelfCode || entry.shelfCode || 'Unknown';
  entry.variance = status === 'Present' ? '0' : '1';
  entry.updatedAt = new Date().toISOString().slice(0, 10);

  const existingIndex = inventoryDb.findIndex((record) => record.itemId === itemId);
  if (existingIndex >= 0) {
    inventoryDb[existingIndex] = entry;
  } else {
    inventoryDb.unshift(entry);
  }

  logAudit(req.user.username, 'inventory_audit', itemId, `Inventory marked as ${status}.`);

  return res.json({ message: 'Inventory status updated.', entry });
});

app.get('/api/reports', authMiddleware(usersDb), (req, res) => {
  const reportData = buildReportPayload();
  res.json(reportData);
});

app.get('/api/reminders', authMiddleware(usersDb), (req, res) => {
  const now = new Date();
  const dueSoon = loansDb
    .filter((loan) => loan.status === 'active')
    .map((loan) => {
      const dueDate = new Date(loan.dueDate);
      const diffDays = Math.ceil((dueDate - now) / (1000 * 60 * 60 * 24));
      return { ...loan, daysUntilDue: diffDays };
    });

  res.json({ reminders: dueSoon, generatedAt: now.toISOString() });
});

app.get('/api/notifications', authMiddleware(usersDb), (req, res) => {
  res.json({ notifications: notificationsDb });
});

app.get('/api/audit', authMiddleware(usersDb), (req, res) => {
  res.json({ auditLog: auditLogDb });
});

app.use((error, _req, res, _next) => {
  console.error(error);
  res.status(500).json({ message: 'An unexpected server error occurred.' });
});

if (process.env.NODE_ENV !== 'production' || !process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`DFFE Library API running on http://localhost:${PORT}`);
  });
}

export default app;
