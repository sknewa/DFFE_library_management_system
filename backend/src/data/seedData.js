import bcrypt from 'bcryptjs';

const daysFromNow = (offset) => {
  const date = new Date();
  date.setDate(date.getDate() + offset);
  return date.toISOString();
};

const hash = (plainText) => bcrypt.hashSync(plainText, 10);

export const seedUsers = [
  {
    id: 'admin-1',
    username: 'dffe_admin1',
    fullName: 'DFFE System Admin 1',
    role: 'admin',
    passwordHash: hash('DFFE_Admin_2025!'),
    email: 'admin1@dffe.gov.za',
    department: 'Directorate: Information Management'
  },
  {
    id: 'admin-2',
    username: 'dffe_admin2',
    fullName: 'DFFE System Admin 2',
    role: 'admin',
    passwordHash: hash('DFFE_Admin_2026!'),
    email: 'admin2@dffe.gov.za',
    department: 'Directorate: Library Services'
  },
  {
    id: 'staff-1',
    username: 'library_staff1',
    fullName: 'Naledi Nkosi',
    role: 'library_staff',
    passwordHash: hash('Staff@DFFE123'),
    email: 'nkosi.n@dffe.gov.za',
    department: 'Cataloguing Unit'
  },
  {
    id: 'staff-2',
    username: 'library_staff2',
    fullName: 'Mpho Mokoena',
    role: 'library_staff',
    passwordHash: hash('Staff@DFFE456'),
    email: 'mokoena.m@dffe.gov.za',
    department: 'Circulation Desk'
  },
  {
    id: 'patron-1',
    username: 'patron_lee',
    fullName: 'A. Lee',
    role: 'patron',
    passwordHash: hash('Patron@DFFE321'),
    email: 'alex.lee@up.ac.za',
    department: 'University of Pretoria'
  },
  {
    id: 'patron-2',
    username: 'patron_molefe',
    fullName: 'K. Molefe',
    role: 'patron',
    passwordHash: hash('Patron@DFFE654'),
    email: 'kgomotso.molefe@sanbi.org.za',
    department: 'SANBI'
  },
  {
    id: 'patron-3',
    username: 'patron_ndlovu',
    fullName: 'S. Ndlovu',
    role: 'patron',
    passwordHash: hash('Patron@DFFE987'),
    email: 'sanelisiwe.ndlovu@arc.agric.za',
    department: 'ARC'
  }
];

export const seedCatalog = [
  {
    id: 'bib-1001',
    title: 'Wetland Ecosystem Management Strategy',
    type: 'Book',
    category: 'Book',
    author: 'Mokoena, A.',
    publisher: 'DFFE',
    isbn: '978-1-23456-789-0',
    callNumber: '333.7 MOK',
    dewey: '333.7',
    subject: 'Environmental management',
    accessionNumber: 'DFFE-2025-001',
    acquiredOn: '2025-01-15',
    location: 'Main Stacks / A-03',
    barcode: 'DFFE1001',
    status: 'available',
    notes: 'Priority collection for wetland conservation policy.'
  },
  {
    id: 'bib-1002',
    title: 'Ocean Governance and Marine Protection',
    type: 'Book',
    category: 'Book',
    author: 'Smith, J. & Naidoo, K.',
    publisher: 'SANBI Press',
    isbn: '978-1-76543-210-9',
    callNumber: '639.2 SMI',
    dewey: '639.2',
    subject: 'Marine governance',
    accessionNumber: 'DFFE-2025-002',
    acquiredOn: '2025-02-12',
    location: 'Main Stacks / B-07',
    barcode: 'DFFE1002',
    status: 'on_loan',
    notes: 'Popular marine policy resource.'
  },
  {
    id: 'bib-1003',
    title: 'Forestry Research Bulletin 2024',
    type: 'Journal Report',
    category: 'Journal Report',
    author: 'DFFE Forestry Research Unit',
    publisher: 'DFFE',
    isbn: 'ISSN-2024-005',
    callNumber: '634.9 FOR',
    dewey: '634.9',
    subject: 'Forestry',
    accessionNumber: 'DFFE-2025-003',
    acquiredOn: '2025-03-20',
    location: 'Periodicals / F-02',
    barcode: 'DFFE1003',
    status: 'available',
    notes: 'Annual bulletin with field research summaries.'
  },
  {
    id: 'bib-1004',
    title: 'Climate Risk Assessment for Coastal Provinces',
    type: 'Conference Paper',
    category: 'Conference Paper',
    author: 'Morris, T.',
    publisher: 'CSIR',
    isbn: '978-0-99888-112-9',
    callNumber: '551.6 MOR',
    dewey: '551.6',
    subject: 'Climate adaptation',
    accessionNumber: 'DFFE-2025-004',
    acquiredOn: '2025-04-10',
    location: 'Reference Desk / C-11',
    barcode: 'DFFE1004',
    status: 'available',
    notes: 'Conference proceedings with sector proposals.'
  },
  {
    id: 'bib-1005',
    title: 'South Africa Biodiversity Portal',
    type: 'Digital Resource',
    category: 'Online Resource',
    author: 'SANBI',
    publisher: 'SANBI',
    isbn: 'URL-portal-001',
    callNumber: '577.8 SAN',
    dewey: '577.8',
    subject: 'Biodiversity data',
    accessionNumber: 'DFFE-2025-005',
    acquiredOn: '2025-05-05',
    location: 'Digital Collection / Online',
    barcode: 'DFFE1005',
    status: 'available',
    notes: 'Digital access portal for species and habitat datasets.'
  },
  {
    id: 'bib-1006',
    title: 'Fisheries Management Framework for Small-Scale Operators',
    type: 'Book',
    category: 'Book',
    author: 'Botha, L. & Dlamini, N.',
    publisher: 'DFFE',
    isbn: '978-1-44567-200-8',
    callNumber: '639.3 BOT',
    dewey: '639.3',
    subject: 'Fisheries management',
    accessionNumber: 'DFFE-2025-006',
    acquiredOn: '2025-06-14',
    location: 'Main Stacks / A-05',
    barcode: 'DFFE1006',
    status: 'available',
    notes: 'Useful for fisheries policy review and compliance training.'
  },
  {
    id: 'bib-1007',
    title: 'National Air Quality Monitoring Report',
    type: 'Journal Report',
    category: 'Journal Report',
    author: 'DFFE Air Quality Unit',
    publisher: 'DFFE',
    isbn: 'ISSN-2025-020',
    callNumber: '363.739 NAT',
    dewey: '363.739',
    subject: 'Air quality',
    accessionNumber: 'DFFE-2025-007',
    acquiredOn: '2025-07-10',
    location: 'Periodicals / Q-04',
    barcode: 'DFFE1007',
    status: 'available',
    notes: 'Quarterly monitoring bulletin.'
  },
  {
    id: 'bib-1008',
    title: 'Biodiversity Offsets in Development Planning',
    type: 'Conference Paper',
    category: 'Conference Paper',
    author: 'Van Wyk, P.',
    publisher: 'UP Press',
    isbn: '978-0-98877-334-7',
    callNumber: '333.95 VAN',
    dewey: '333.95',
    subject: 'Biodiversity offsets',
    accessionNumber: 'DFFE-2025-008',
    acquiredOn: '2025-07-20',
    location: 'Reference / B-12',
    barcode: 'DFFE1008',
    status: 'on_loan',
    notes: 'Key conference paper for strategic environmental assessments.'
  },
  {
    id: 'bib-1009',
    title: 'Forests and Climate Resilience Database',
    type: 'Digital Resource',
    category: 'Online Resource',
    author: 'FAO & DFFE',
    publisher: 'FAO',
    isbn: 'URL-database-017',
    callNumber: '634.9 FAO',
    dewey: '634.9',
    subject: 'Climate resilience',
    accessionNumber: 'DFFE-2025-009',
    acquiredOn: '2025-08-01',
    location: 'Digital Collection / Online',
    barcode: 'DFFE1009',
    status: 'available',
    notes: 'Online geospatial resource with forest vulnerability mapping.'
  },
  {
    id: 'bib-1010',
    title: 'Protected Areas and Community Stewardship',
    type: 'Book',
    category: 'Book',
    author: 'Hlatshwayo, M.',
    publisher: 'DFFE',
    isbn: '978-1-22345-991-0',
    callNumber: '333.78 HLA',
    dewey: '333.78',
    subject: 'Protected areas',
    accessionNumber: 'DFFE-2025-010',
    acquiredOn: '2025-08-12',
    location: 'Main Stacks / C-02',
    barcode: 'DFFE1010',
    status: 'available',
    notes: 'High-demand policy resource for community governance.'
  }
];

export const seedLoans = [
  {
    id: 'loan-1',
    itemId: 'bib-1002',
    patronId: 'patron-1',
    patronName: 'A. Lee',
    itemTitle: 'Ocean Governance and Marine Protection',
    issuedAt: daysFromNow(-10),
    dueDate: daysFromNow(-2),
    renewalCount: 0,
    status: 'overdue'
  },
  {
    id: 'loan-2',
    itemId: 'bib-1001',
    patronId: 'patron-1',
    patronName: 'A. Lee',
    itemTitle: 'Wetland Ecosystem Management Strategy',
    issuedAt: daysFromNow(-5),
    dueDate: daysFromNow(3),
    renewalCount: 1,
    status: 'active'
  },
  {
    id: 'loan-3',
    itemId: 'bib-1008',
    patronId: 'patron-2',
    patronName: 'K. Molefe',
    itemTitle: 'Biodiversity Offsets in Development Planning',
    issuedAt: daysFromNow(-8),
    dueDate: daysFromNow(1),
    renewalCount: 0,
    status: 'active'
  },
  {
    id: 'loan-4',
    itemId: 'bib-1006',
    patronId: 'patron-3',
    patronName: 'S. Ndlovu',
    itemTitle: 'Fisheries Management Framework for Small-Scale Operators',
    issuedAt: daysFromNow(-15),
    dueDate: daysFromNow(-7),
    renewalCount: 1,
    status: 'overdue'
  },
  {
    id: 'loan-5',
    itemId: 'bib-1010',
    patronId: 'patron-2',
    patronName: 'K. Molefe',
    itemTitle: 'Protected Areas and Community Stewardship',
    issuedAt: daysFromNow(-3),
    dueDate: daysFromNow(12),
    renewalCount: 0,
    status: 'active'
  }
];

export const seedInventory = [
  { id: 'inv-1', itemId: 'bib-1001', shelfCode: 'A-03', status: 'Present', variance: '0', updatedAt: '2025-08-18' },
  { id: 'inv-2', itemId: 'bib-1002', shelfCode: 'B-07', status: 'Missing', variance: '1', updatedAt: '2025-08-18' },
  { id: 'inv-3', itemId: 'bib-1003', shelfCode: 'F-02', status: 'Present', variance: '0', updatedAt: '2025-08-18' },
  { id: 'inv-4', itemId: 'bib-1004', shelfCode: 'C-11', status: 'Misplaced', variance: '1', updatedAt: '2025-08-18' },
  { id: 'inv-5', itemId: 'bib-1005', shelfCode: 'Online', status: 'Present', variance: '0', updatedAt: '2025-08-18' },
  { id: 'inv-6', itemId: 'bib-1006', shelfCode: 'A-05', status: 'Present', variance: '0', updatedAt: '2025-08-19' },
  { id: 'inv-7', itemId: 'bib-1007', shelfCode: 'Q-04', status: 'Damaged', variance: '1', updatedAt: '2025-08-19' },
  { id: 'inv-8', itemId: 'bib-1008', shelfCode: 'B-12', status: 'Missing', variance: '1', updatedAt: '2025-08-19' },
  { id: 'inv-9', itemId: 'bib-1009', shelfCode: 'Online', status: 'Present', variance: '0', updatedAt: '2025-08-19' },
  { id: 'inv-10', itemId: 'bib-1010', shelfCode: 'C-02', status: 'Present', variance: '0', updatedAt: '2025-08-19' }
];

export const seedRequests = [
  {
    id: 'ill-1',
    itemTitle: 'Forest Carbon Accounting Manual',
    requestType: 'interlibrary',
    sourceInstitution: 'CSIR',
    status: 'approved',
    requestedBy: 'Naledi Nkosi'
  },
  {
    id: 'ill-2',
    itemTitle: 'National Water Policy Digest',
    requestType: 'branch',
    sourceInstitution: 'ARC',
    status: 'pending',
    requestedBy: 'A. Lee'
  },
  {
    id: 'ill-3',
    itemTitle: 'Coastal Ecosystem Risk Atlas',
    requestType: 'interlibrary',
    sourceInstitution: 'UP',
    status: 'in_transit',
    requestedBy: 'K. Molefe'
  },
  {
    id: 'ill-4',
    itemTitle: 'Marine Spatial Planning Handbook',
    requestType: 'branch',
    sourceInstitution: 'SANBI',
    status: 'pending',
    requestedBy: 'S. Ndlovu'
  }
];

export const seedNotifications = [
  { id: 'note-1', type: 'due_soon', recipient: 'A. Lee', message: 'Wetland Ecosystem Management Strategy is due in 3 days.', sentAt: new Date().toISOString() },
  { id: 'note-2', type: 'overdue', recipient: 'A. Lee', message: 'Ocean Governance and Marine Protection is overdue by 2 days.', sentAt: new Date().toISOString() },
  { id: 'note-3', type: 'due_today', recipient: 'K. Molefe', message: 'Biodiversity Offsets in Development Planning is due today.', sentAt: new Date().toISOString() },
  { id: 'note-4', type: 'overdue', recipient: 'S. Ndlovu', message: 'Fisheries Management Framework for Small-Scale Operators is overdue by 1 week.', sentAt: new Date().toISOString() },
  { id: 'note-5', type: 'due_soon', recipient: 'A. Lee', message: 'Protected Areas and Community Stewardship is due in 3 days.', sentAt: new Date().toISOString() }
];

export const seedAuditLog = [
  { id: 'audit-1', actor: 'dffe_admin1', action: 'catalog_update', entity: 'bib-1001', timestamp: new Date().toISOString(), details: 'Updated call number metadata.' },
  { id: 'audit-2', actor: 'library_staff1', action: 'loan_checkout', entity: 'loan-1', timestamp: new Date().toISOString(), details: 'Issued to A. Lee.' },
  { id: 'audit-3', actor: 'library_staff2', action: 'inventory_audit', entity: 'bib-1007', timestamp: new Date().toISOString(), details: 'Marked resource as damaged during stocktaking.' },
  { id: 'audit-4', actor: 'dffe_admin2', action: 'ill_request', entity: 'ill-3', timestamp: new Date().toISOString(), details: 'Approved external loan request for UP.' },
  { id: 'audit-5', actor: 'library_staff1', action: 'loan_renew', entity: 'loan-2', timestamp: new Date().toISOString(), details: 'Extended due date by 7 days.' }
];
