CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  username TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL,
  role TEXT NOT NULL,
  email TEXT,
  department TEXT
);

CREATE TABLE IF NOT EXISTS catalog (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  type TEXT NOT NULL,
  category TEXT NOT NULL,
  author TEXT,
  publisher TEXT,
  isbn TEXT,
  call_number TEXT,
  dewey TEXT,
  subject TEXT,
  accession_number TEXT,
  acquired_on TEXT,
  location TEXT,
  barcode TEXT,
  status TEXT,
  notes TEXT
);

CREATE TABLE IF NOT EXISTS loans (
  id TEXT PRIMARY KEY,
  item_id TEXT NOT NULL,
  patron_id TEXT NOT NULL,
  patron_name TEXT NOT NULL,
  item_title TEXT NOT NULL,
  issued_at TEXT NOT NULL,
  due_date TEXT NOT NULL,
  renewal_count INTEGER DEFAULT 0,
  status TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS inventory (
  id TEXT PRIMARY KEY,
  item_id TEXT NOT NULL,
  shelf_code TEXT,
  status TEXT,
  variance TEXT,
  updated_at TEXT
);

CREATE TABLE IF NOT EXISTS audit_log (
  id TEXT PRIMARY KEY,
  actor TEXT,
  action TEXT,
  entity TEXT,
  timestamp TEXT,
  details TEXT
);
