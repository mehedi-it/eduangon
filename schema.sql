-- ============================================================
-- EduAngon (এডুঅঙ্গন) — Complete D1 Database Schema
-- Multi-Tenant Educational ERP: School, Madrasa, Coaching
-- Cloudflare D1 (SQLite) Compatible
-- ============================================================

-- ===================== CORE TENANCY ========================
CREATE TABLE IF NOT EXISTS tenants (
  id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  name TEXT NOT NULL,
  name_bn TEXT,
  slug TEXT UNIQUE NOT NULL,
  type TEXT NOT NULL CHECK(type IN ('school','madrasa','coaching')),
  eiin_number TEXT,
  mpo_code TEXT,
  address TEXT,
  address_bn TEXT,
  district TEXT,
  upazila TEXT,
  phone TEXT,
  email TEXT,
  website TEXT,
  logo_url TEXT,
  residential_enabled INTEGER DEFAULT 0,
  dual_calendar_enabled INTEGER DEFAULT 0,
  hijri_calendar_enabled INTEGER DEFAULT 0,
  academic_session TEXT DEFAULT '2026-2027',
  hijri_session TEXT DEFAULT '1448',
  currency_symbol TEXT DEFAULT '৳',
  sms_gateway TEXT,
  sms_api_key TEXT,
  created_at TEXT DEFAULT (datetime('now')),
  updated_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  tenant_id TEXT NOT NULL REFERENCES tenants(id),
  username TEXT NOT NULL,
  email TEXT,
  phone TEXT,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL CHECK(role IN ('super_admin','admin','teacher','accountant','librarian','hostel_warden','guardian','student')),
  name TEXT NOT NULL,
  name_bn TEXT,
  avatar_url TEXT,
  is_active INTEGER DEFAULT 1,
  last_login TEXT,
  created_at TEXT DEFAULT (datetime('now')),
  UNIQUE(tenant_id, username)
);

CREATE TABLE IF NOT EXISTS academic_sessions (
  id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  tenant_id TEXT NOT NULL REFERENCES tenants(id),
  name TEXT NOT NULL,
  name_bn TEXT,
  start_date TEXT NOT NULL,
  end_date TEXT NOT NULL,
  is_current INTEGER DEFAULT 0,
  created_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS classes (
  id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  tenant_id TEXT NOT NULL REFERENCES tenants(id),
  name TEXT NOT NULL,
  name_bn TEXT,
  numeric_level INTEGER,
  stream TEXT CHECK(stream IN ('general','science','arts','commerce','hifz','kitab','nazera','alia','qawmi')),
  shift TEXT CHECK(shift IN ('morning','day','evening')),
  sort_order INTEGER DEFAULT 0,
  created_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS sections (
  id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  tenant_id TEXT NOT NULL REFERENCES tenants(id),
  class_id TEXT NOT NULL REFERENCES classes(id),
  name TEXT NOT NULL,
  name_bn TEXT,
  capacity INTEGER DEFAULT 60,
  class_teacher_id TEXT REFERENCES staff(id),
  created_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS subjects (
  id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  tenant_id TEXT NOT NULL REFERENCES tenants(id),
  name TEXT NOT NULL,
  name_bn TEXT,
  code TEXT,
  type TEXT CHECK(type IN ('mandatory','optional','elective','practical','quran','arabic','islamic')),
  full_marks INTEGER DEFAULT 100,
  pass_marks INTEGER DEFAULT 33,
  class_id TEXT REFERENCES classes(id),
  created_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS staff (
  id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  tenant_id TEXT NOT NULL REFERENCES tenants(id),
  user_id TEXT REFERENCES users(id),
  staff_id_number TEXT,
  name TEXT NOT NULL,
  name_bn TEXT,
  designation TEXT,
  designation_bn TEXT,
  department TEXT,
  phone TEXT,
  email TEXT,
  nid TEXT,
  photo_url TEXT,
  joining_date TEXT,
  employment_type TEXT CHECK(employment_type IN ('permanent','mpo','guest','part_time','contractual')),
  basic_salary REAL DEFAULT 0,
  bank_account TEXT,
  bank_name TEXT,
  is_active INTEGER DEFAULT 1,
  created_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS students (
  id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  tenant_id TEXT NOT NULL REFERENCES tenants(id),
  student_id_number TEXT NOT NULL,
  admission_date TEXT,
  session_id TEXT REFERENCES academic_sessions(id),
  class_id TEXT NOT NULL REFERENCES classes(id),
  section_id TEXT REFERENCES sections(id),
  roll_number INTEGER,
  name TEXT NOT NULL,
  name_bn TEXT,
  date_of_birth TEXT,
  gender TEXT CHECK(gender IN ('male','female','other')),
  blood_group TEXT,
  religion TEXT,
  nationality TEXT DEFAULT 'Bangladeshi',
  birth_certificate_no TEXT,
  photo_url TEXT,
  father_name TEXT,
  father_name_bn TEXT,
  father_phone TEXT,
  father_occupation TEXT,
  mother_name TEXT,
  mother_name_bn TEXT,
  mother_phone TEXT,
  guardian_name TEXT,
  guardian_phone TEXT,
  guardian_relation TEXT,
  present_address TEXT,
  permanent_address TEXT,
  status TEXT DEFAULT 'active' CHECK(status IN ('active','inactive','graduated','transferred','expelled','dropped')),
  quota TEXT CHECK(quota IN ('general','freedom_fighter','tribal','disabled','orphan')),
  previous_school TEXT,
  previous_class TEXT,
  is_residential INTEGER DEFAULT 0,
  room_number TEXT,
  bed_number TEXT,
  batch_id TEXT,
  id_card_printed INTEGER DEFAULT 0,
  id_card_print_date TEXT,
  barcode TEXT,
  rfid_tag TEXT,
  created_at TEXT DEFAULT (datetime('now')),
  updated_at TEXT DEFAULT (datetime('now')),
  UNIQUE(tenant_id, student_id_number)
);

CREATE TABLE IF NOT EXISTS admission_applications (
  id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  tenant_id TEXT NOT NULL REFERENCES tenants(id),
  session_id TEXT REFERENCES academic_sessions(id),
  class_id TEXT NOT NULL REFERENCES classes(id),
  applicant_name TEXT NOT NULL,
  applicant_name_bn TEXT,
  father_name TEXT,
  mother_name TEXT,
  date_of_birth TEXT,
  phone TEXT,
  email TEXT,
  gender TEXT,
  quota TEXT,
  previous_school TEXT,
  previous_gpa REAL,
  exam_score REAL,
  merit_position INTEGER,
  lottery_number TEXT,
  status TEXT DEFAULT 'pending' CHECK(status IN ('pending','shortlisted','selected','waiting_list','rejected','enrolled')),
  selection_method TEXT CHECK(selection_method IN ('merit','lottery','direct')),
  lottery_seed TEXT,
  applied_at TEXT DEFAULT (datetime('now')),
  processed_at TEXT
);

CREATE TABLE IF NOT EXISTS attendance (
  id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  tenant_id TEXT NOT NULL REFERENCES tenants(id),
  student_id TEXT NOT NULL REFERENCES students(id),
  date TEXT NOT NULL,
  status TEXT NOT NULL CHECK(status IN ('present','absent','late','leave','holiday')),
  check_in_time TEXT,
  check_out_time TEXT,
  method TEXT CHECK(method IN ('biometric','rfid','manual','app')),
  device_id TEXT,
  remarks TEXT,
  recorded_by TEXT REFERENCES users(id),
  created_at TEXT DEFAULT (datetime('now')),
  UNIQUE(tenant_id, student_id, date)
);

CREATE TABLE IF NOT EXISTS staff_attendance (
  id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  tenant_id TEXT NOT NULL REFERENCES tenants(id),
  staff_id TEXT NOT NULL REFERENCES staff(id),
  date TEXT NOT NULL,
  status TEXT NOT NULL CHECK(status IN ('present','absent','late','leave','holiday')),
  check_in_time TEXT,
  check_out_time TEXT,
  method TEXT CHECK(method IN ('biometric','rfid','manual')),
  created_at TEXT DEFAULT (datetime('now')),
  UNIQUE(tenant_id, staff_id, date)
);

CREATE TABLE IF NOT EXISTS exams (
  id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  tenant_id TEXT NOT NULL REFERENCES tenants(id),
  session_id TEXT REFERENCES academic_sessions(id),
  name TEXT NOT NULL,
  name_bn TEXT,
  type TEXT CHECK(type IN ('class_test','mid_term','final','annual','model_test','board_mock')),
  start_date TEXT,
  end_date TEXT,
  is_published INTEGER DEFAULT 0,
  created_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS exam_marks (
  id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  tenant_id TEXT NOT NULL REFERENCES tenants(id),
  exam_id TEXT NOT NULL REFERENCES exams(id),
  student_id TEXT NOT NULL REFERENCES students(id),
  subject_id TEXT NOT NULL REFERENCES subjects(id),
  written_marks REAL DEFAULT 0,
  mcq_marks REAL DEFAULT 0,
  practical_marks REAL DEFAULT 0,
  assignment_marks REAL DEFAULT 0,
  total_marks REAL DEFAULT 0,
  grade TEXT,
  grade_point REAL,
  is_absent INTEGER DEFAULT 0,
  remarks TEXT,
  entered_by TEXT REFERENCES users(id),
  created_at TEXT DEFAULT (datetime('now')),
  UNIQUE(exam_id, student_id, subject_id)
);

CREATE TABLE IF NOT EXISTS fee_heads (
  id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  tenant_id TEXT NOT NULL REFERENCES tenants(id),
  name TEXT NOT NULL,
  name_bn TEXT,
  amount REAL NOT NULL,
  frequency TEXT CHECK(frequency IN ('one_time','monthly','quarterly','half_yearly','yearly')),
  class_id TEXT REFERENCES classes(id),
  is_active INTEGER DEFAULT 1,
  created_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS fee_collections (
  id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  tenant_id TEXT NOT NULL REFERENCES tenants(id),
  student_id TEXT NOT NULL REFERENCES students(id),
  fee_head_id TEXT REFERENCES fee_heads(id),
  amount REAL NOT NULL,
  discount REAL DEFAULT 0,
  fine REAL DEFAULT 0,
  paid_amount REAL NOT NULL,
  payment_method TEXT CHECK(payment_method IN ('cash','bkash','nagad','rocket','bank','pos')),
  transaction_id TEXT,
  receipt_number TEXT,
  month TEXT,
  year TEXT,
  status TEXT DEFAULT 'paid' CHECK(status IN ('paid','partial','due','waived','refunded')),
  collected_by TEXT REFERENCES users(id),
  payment_date TEXT DEFAULT (datetime('now')),
  created_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS fee_dues (
  id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  tenant_id TEXT NOT NULL REFERENCES tenants(id),
  student_id TEXT NOT NULL REFERENCES students(id),
  fee_head_id TEXT REFERENCES fee_heads(id),
  amount REAL NOT NULL,
  month TEXT,
  year TEXT,
  due_date TEXT,
  is_locked INTEGER DEFAULT 0,
  lock_reason TEXT,
  sms_sent INTEGER DEFAULT 0,
  sms_sent_date TEXT,
  created_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS hifz_logs (
  id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  tenant_id TEXT NOT NULL REFERENCES tenants(id),
  student_id TEXT NOT NULL REFERENCES students(id),
  date TEXT NOT NULL,
  stage TEXT NOT NULL CHECK(stage IN ('sabaq','sabqi','manzil','daur')),
  surah_number INTEGER,
  surah_name TEXT,
  surah_name_bn TEXT,
  ayah_from INTEGER,
  ayah_to INTEGER,
  juz_number INTEGER,
  page_from INTEGER,
  page_to INTEGER,
  quality_rating INTEGER CHECK(quality_rating BETWEEN 1 AND 5),
  tajweed_score INTEGER CHECK(tajweed_score BETWEEN 0 AND 100),
  fluency_score INTEGER CHECK(fluency_score BETWEEN 0 AND 100),
  mistakes INTEGER DEFAULT 0,
  teacher_notes TEXT,
  teacher_id TEXT REFERENCES staff(id),
  status TEXT DEFAULT 'in_progress' CHECK(status IN ('in_progress','completed','needs_revision','stagnant')),
  created_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS rooms (
  id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  tenant_id TEXT NOT NULL REFERENCES tenants(id),
  room_number TEXT NOT NULL,
  building TEXT,
  floor INTEGER,
  capacity INTEGER DEFAULT 4,
  occupied INTEGER DEFAULT 0,
  room_type TEXT CHECK(room_type IN ('student','staff','guest')),
  created_at TEXT DEFAULT (datetime('now')),
  UNIQUE(tenant_id, room_number)
);

CREATE TABLE IF NOT EXISTS mess_daily_bazar (
  id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  tenant_id TEXT NOT NULL REFERENCES tenants(id),
  date TEXT NOT NULL,
  item_name TEXT NOT NULL,
  item_name_bn TEXT,
  quantity REAL,
  unit TEXT,
  unit_price REAL,
  total_cost REAL,
  vendor TEXT,
  purchased_by TEXT REFERENCES staff(id),
  receipt_photo_url TEXT,
  meal_type TEXT CHECK(meal_type IN ('breakfast','lunch','dinner','snack')),
  boarder_count INTEGER,
  per_head_cost REAL,
  created_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS mess_tokens (
  id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  tenant_id TEXT NOT NULL REFERENCES tenants(id),
  student_id TEXT NOT NULL REFERENCES students(id),
  month TEXT NOT NULL,
  year TEXT NOT NULL,
  total_meals INTEGER DEFAULT 0,
  breakfast_count INTEGER DEFAULT 0,
  lunch_count INTEGER DEFAULT 0,
  dinner_count INTEGER DEFAULT 0,
  total_cost REAL DEFAULT 0,
  paid_amount REAL DEFAULT 0,
  status TEXT DEFAULT 'active',
  created_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS out_passes (
  id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  tenant_id TEXT NOT NULL REFERENCES tenants(id),
  student_id TEXT NOT NULL REFERENCES students(id),
  pass_type TEXT CHECK(pass_type IN ('day_pass','overnight','weekend','emergency','medical')),
  reason TEXT,
  reason_bn TEXT,
  destination TEXT,
  guardian_name TEXT,
  guardian_phone TEXT,
  guardian_verified INTEGER DEFAULT 0,
  guardian_otp TEXT,
  requested_date TEXT,
  departure_time TEXT,
  expected_return TEXT,
  actual_return TEXT,
  status TEXT DEFAULT 'pending' CHECK(status IN ('pending','approved','rejected','active','returned','overdue')),
  approved_by TEXT REFERENCES users(id),
  gate_out_time TEXT,
  gate_in_time TEXT,
  created_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS fund_accounts (
  id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  tenant_id TEXT NOT NULL REFERENCES tenants(id),
  name TEXT NOT NULL,
  name_bn TEXT,
  type TEXT NOT NULL CHECK(type IN ('general','lillah','zakat','sadaqah','fitra','qurbani','waqf','donation')),
  balance REAL DEFAULT 0,
  created_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS fund_transactions (
  id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  tenant_id TEXT NOT NULL REFERENCES tenants(id),
  account_id TEXT NOT NULL REFERENCES fund_accounts(id),
  type TEXT NOT NULL CHECK(type IN ('credit','debit')),
  amount REAL NOT NULL,
  description TEXT,
  description_bn TEXT,
  donor_name TEXT,
  donor_phone TEXT,
  donor_address TEXT,
  category TEXT,
  receipt_number TEXT,
  payment_method TEXT,
  reference TEXT,
  recorded_by TEXT REFERENCES users(id),
  transaction_date TEXT DEFAULT (datetime('now')),
  created_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS payroll (
  id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  tenant_id TEXT NOT NULL REFERENCES tenants(id),
  staff_id TEXT NOT NULL REFERENCES staff(id),
  month TEXT NOT NULL,
  year TEXT NOT NULL,
  basic_salary REAL DEFAULT 0,
  house_rent REAL DEFAULT 0,
  medical REAL DEFAULT 0,
  transport REAL DEFAULT 0,
  bonus REAL DEFAULT 0,
  honorarium REAL DEFAULT 0,
  deductions REAL DEFAULT 0,
  tax REAL DEFAULT 0,
  net_salary REAL DEFAULT 0,
  payment_method TEXT,
  payment_date TEXT,
  status TEXT DEFAULT 'pending' CHECK(status IN ('pending','processed','paid','held')),
  created_at TEXT DEFAULT (datetime('now')),
  UNIQUE(tenant_id, staff_id, month, year)
);

CREATE TABLE IF NOT EXISTS class_routines (
  id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  tenant_id TEXT NOT NULL REFERENCES tenants(id),
  class_id TEXT NOT NULL REFERENCES classes(id),
  section_id TEXT REFERENCES sections(id),
  day TEXT NOT NULL CHECK(day IN ('saturday','sunday','monday','tuesday','wednesday','thursday','friday')),
  period_number INTEGER NOT NULL,
  start_time TEXT NOT NULL,
  end_time TEXT NOT NULL,
  subject_id TEXT REFERENCES subjects(id),
  teacher_id TEXT REFERENCES staff(id),
  room_number TEXT,
  is_break INTEGER DEFAULT 0,
  created_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS exam_seat_plans (
  id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  tenant_id TEXT NOT NULL REFERENCES tenants(id),
  exam_id TEXT NOT NULL REFERENCES exams(id),
  room_name TEXT NOT NULL,
  floor TEXT,
  capacity INTEGER,
  student_id TEXT REFERENCES students(id),
  seat_number TEXT,
  row_number INTEGER,
  column_number INTEGER,
  created_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS library_books (
  id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  tenant_id TEXT NOT NULL REFERENCES tenants(id),
  title TEXT NOT NULL,
  title_bn TEXT,
  author TEXT,
  isbn TEXT,
  category TEXT,
  publisher TEXT,
  total_copies INTEGER DEFAULT 1,
  available_copies INTEGER DEFAULT 1,
  shelf_location TEXT,
  cover_url TEXT,
  created_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS book_issues (
  id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  tenant_id TEXT NOT NULL REFERENCES tenants(id),
  book_id TEXT NOT NULL REFERENCES library_books(id),
  student_id TEXT REFERENCES students(id),
  staff_id TEXT REFERENCES staff(id),
  issue_date TEXT NOT NULL,
  due_date TEXT NOT NULL,
  return_date TEXT,
  fine REAL DEFAULT 0,
  status TEXT DEFAULT 'issued' CHECK(status IN ('issued','returned','overdue','lost')),
  created_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS batches (
  id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  tenant_id TEXT NOT NULL REFERENCES tenants(id),
  name TEXT NOT NULL,
  name_bn TEXT,
  target_exam TEXT,
  start_date TEXT,
  end_date TEXT,
  schedule TEXT,
  max_students INTEGER,
  enrolled_count INTEGER DEFAULT 0,
  fee_amount REAL,
  teacher_id TEXT REFERENCES staff(id),
  is_active INTEGER DEFAULT 1,
  created_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS omr_evaluations (
  id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  tenant_id TEXT NOT NULL REFERENCES tenants(id),
  batch_id TEXT REFERENCES batches(id),
  exam_name TEXT NOT NULL,
  student_id TEXT NOT NULL REFERENCES students(id),
  total_questions INTEGER DEFAULT 100,
  correct_answers INTEGER DEFAULT 0,
  wrong_answers INTEGER DEFAULT 0,
  skipped INTEGER DEFAULT 0,
  positive_marks REAL DEFAULT 0,
  negative_marks REAL DEFAULT 0,
  net_score REAL DEFAULT 0,
  rank INTEGER,
  evaluated_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS lecture_sheets (
  id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  tenant_id TEXT NOT NULL REFERENCES tenants(id),
  title TEXT NOT NULL,
  subject TEXT,
  batch_id TEXT REFERENCES batches(id),
  total_stock INTEGER DEFAULT 0,
  distributed INTEGER DEFAULT 0,
  remaining INTEGER DEFAULT 0,
  price_per_unit REAL DEFAULT 0,
  created_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS sms_logs (
  id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  tenant_id TEXT NOT NULL REFERENCES tenants(id),
  recipient_phone TEXT NOT NULL,
  recipient_name TEXT,
  message TEXT NOT NULL,
  type TEXT CHECK(type IN ('attendance','fee_reminder','result','notice','otp','custom')),
  status TEXT DEFAULT 'queued' CHECK(status IN ('queued','sent','delivered','failed')),
  gateway_response TEXT,
  sent_at TEXT,
  created_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS notices (
  id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  tenant_id TEXT NOT NULL REFERENCES tenants(id),
  title TEXT NOT NULL,
  title_bn TEXT,
  content TEXT,
  content_bn TEXT,
  type TEXT CHECK(type IN ('general','academic','exam','event','emergency','holiday')),
  target_audience TEXT CHECK(target_audience IN ('all','students','teachers','guardians','staff')),
  attachment_url TEXT,
  is_published INTEGER DEFAULT 0,
  published_at TEXT,
  created_by TEXT REFERENCES users(id),
  created_at TEXT DEFAULT (datetime('now'))
);

-- ===================== EDITION-SPECIFIC MODULES =====================
-- 1. Transport & Fleet Management (School Edition)
CREATE TABLE IF NOT EXISTS transport_routes (
  id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  tenant_id TEXT NOT NULL REFERENCES tenants(id),
  route_name TEXT NOT NULL,
  route_name_bn TEXT,
  vehicle_number TEXT NOT NULL,
  driver_name TEXT,
  driver_phone TEXT,
  capacity INTEGER DEFAULT 40,
  monthly_fee REAL DEFAULT 0,
  pickup_points TEXT,
  departure_time TEXT,
  status TEXT DEFAULT 'active' CHECK(status IN ('active','maintenance','inactive')),
  created_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS transport_members (
  id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  tenant_id TEXT NOT NULL REFERENCES tenants(id),
  route_id TEXT NOT NULL REFERENCES transport_routes(id),
  student_id TEXT NOT NULL REFERENCES students(id),
  pickup_point TEXT NOT NULL,
  status TEXT DEFAULT 'active' CHECK(status IN ('active','paused','cancelled')),
  created_at TEXT DEFAULT (datetime('now'))
);

-- 2. Certificates & BANBEIS EMIS Compliance (School Edition)
CREATE TABLE IF NOT EXISTS certificates (
  id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  tenant_id TEXT NOT NULL REFERENCES tenants(id),
  certificate_type TEXT NOT NULL CHECK(certificate_type IN ('transfer','testimonial','character','merit')),
  certificate_no TEXT UNIQUE NOT NULL,
  student_id TEXT NOT NULL REFERENCES students(id),
  issue_date TEXT NOT NULL,
  gpa REAL,
  conduct TEXT DEFAULT 'Satisfactory',
  reason TEXT,
  issued_by TEXT REFERENCES users(id),
  status TEXT DEFAULT 'issued' CHECK(status IN ('draft','issued','revoked')),
  created_at TEXT DEFAULT (datetime('now'))
);

-- 3. Abashik Dormitory & Hujra Allocation (Madrasa Edition)
CREATE TABLE IF NOT EXISTS dormitories (
  id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  tenant_id TEXT NOT NULL REFERENCES tenants(id),
  building_name TEXT NOT NULL,
  building_name_bn TEXT,
  floor_number INTEGER DEFAULT 1,
  room_number TEXT NOT NULL,
  room_name_bn TEXT,
  total_beds INTEGER DEFAULT 8,
  warden_name TEXT,
  warden_phone TEXT,
  status TEXT DEFAULT 'active' CHECK(status IN ('active','full','maintenance')),
  created_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS bed_allocations (
  id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  tenant_id TEXT NOT NULL REFERENCES tenants(id),
  dormitory_id TEXT NOT NULL REFERENCES dormitories(id),
  bed_number TEXT NOT NULL,
  student_id TEXT NOT NULL REFERENCES students(id),
  allocated_date TEXT DEFAULT (datetime('now')),
  status TEXT DEFAULT 'occupied' CHECK(status IN ('occupied','vacated')),
  created_at TEXT DEFAULT (datetime('now'))
);

-- 4. Public Website & Theme Studio Configs (All Editions)
CREATE TABLE IF NOT EXISTS website_configs (
  id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  tenant_id TEXT UNIQUE NOT NULL REFERENCES tenants(id),
  website_category TEXT NOT NULL DEFAULT 'high-school' CHECK(website_category IN ('kg-school','high-school','college','coaching','alia-madrasah','qawmi-madrasah','modern-islamic')),
  active_layout INTEGER NOT NULL DEFAULT 1 CHECK(active_layout IN (1, 2, 3)),
  institution_name TEXT,
  institution_name_bn TEXT,
  eiin_code TEXT,
  board_code TEXT,
  head_name TEXT,
  head_title TEXT,
  head_message TEXT,
  hotline TEXT,
  email TEXT,
  address TEXT,
  address_bn TEXT,
  notices_json TEXT DEFAULT '[]',
  gallery_json TEXT DEFAULT '[]',
  feature_toggles TEXT DEFAULT '{"onlineAdmission":true,"resultLookup":true,"admitCard":true,"bkashPayment":true}',
  is_published INTEGER DEFAULT 1,
  updated_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS website_notices (
  id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  tenant_id TEXT NOT NULL REFERENCES tenants(id),
  title TEXT NOT NULL,
  title_bn TEXT,
  category TEXT DEFAULT 'general',
  published_date TEXT DEFAULT (date('now')),
  attachment_url TEXT,
  is_pinned INTEGER DEFAULT 0,
  created_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS website_sections (
  tenant_id TEXT PRIMARY KEY REFERENCES tenants(id),
  identity_json TEXT DEFAULT '{}',
  messages_json TEXT DEFAULT '{}',
  committee_json TEXT DEFAULT '[]',
  teachers_json TEXT DEFAULT '[]',
  notices_json TEXT DEFAULT '[]',
  stats_json TEXT DEFAULT '{}',
  gallery_json TEXT DEFAULT '[]',
  govt_links_json TEXT DEFAULT '[]',
  visibility_toggles_json TEXT DEFAULT '{}',
  updated_at TEXT DEFAULT (datetime('now'))
);

-- ===================== INDEXES =============================
CREATE INDEX IF NOT EXISTS idx_users_tenant ON users(tenant_id);
CREATE INDEX IF NOT EXISTS idx_students_tenant ON students(tenant_id);
CREATE INDEX IF NOT EXISTS idx_students_class ON students(tenant_id, class_id);
CREATE INDEX IF NOT EXISTS idx_attendance_date ON attendance(tenant_id, date);
CREATE INDEX IF NOT EXISTS idx_attendance_student ON attendance(student_id, date);
CREATE INDEX IF NOT EXISTS idx_fee_student ON fee_collections(student_id);
CREATE INDEX IF NOT EXISTS idx_fee_dues_student ON fee_dues(student_id);
CREATE INDEX IF NOT EXISTS idx_hifz_student ON hifz_logs(student_id, date);
CREATE INDEX IF NOT EXISTS idx_exam_marks ON exam_marks(exam_id, student_id);
CREATE INDEX IF NOT EXISTS idx_fund_tx ON fund_transactions(account_id);
CREATE INDEX IF NOT EXISTS idx_outpass_student ON out_passes(student_id);
CREATE INDEX IF NOT EXISTS idx_payroll_staff ON payroll(staff_id, month, year);
CREATE INDEX IF NOT EXISTS idx_sms_tenant ON sms_logs(tenant_id, created_at);
