-- ============================================================
-- EduAngon (এডুঅঙ্গন) — Realistic Bangladeshi Production Seed Data
-- 3 Strictly Isolated Software Editions:
-- 1. School & College: Agrani Model High School & College, Chattogram
-- 2. Madrasa & Residential: Jamia Islamia Darul Uloom Madrasa & Yateemkhana, Lalbagh, Dhaka
-- 3. Coaching & Admission: Apex Medical & University Admission Coaching, Farmgate, Dhaka
-- ============================================================

-- 1. TENANTS (3 ISOLATED EDITIONS)
INSERT OR REPLACE INTO tenants (
  id, name, name_bn, slug, type, eiin_number, mpo_code, address, address_bn, district, upazila,
  phone, email, website, residential_enabled, dual_calendar_enabled, hijri_calendar_enabled,
  academic_session, hijri_session, currency_symbol
) VALUES
('tenant-school-01', 'Agrani Model High School & College', 'অগ্রণী মডেল উচ্চ বিদ্যালয় ও কলেজ', 'agrani-model', 'school', '108234', 'MPO-1082', 'Chawkbazar, Chattogram-4203', 'চকবাজার, চট্টগ্রাম-৪২০৩', 'Chattogram', 'Chawkbazar', '01788326333', 'admin@agranischool.edu.bd', 'https://mehediit.com', 0, 0, 0, '2026', NULL, '৳'),
('tenant-madrasa-01', 'Jamia Islamia Darul Uloom Madrasa & Yateemkhana', 'দারুল উলূম ইসলামিয়া মাদ্রাসা ও এতিমখানা', 'darul-uloom', 'madrasa', '981245', 'MPO-4091', 'Lalbagh, Dhaka-1211', 'লালবাগ, ঢাকা-১২১১', 'Dhaka', 'Lalbagh', '01788326333', 'info@darululoom-dhaka.edu.bd', 'https://mehediit.com', 1, 1, 1, '2026-2027', '1448', '৳'),
('tenant-coaching-01', 'Apex Medical & University Admission Coaching', 'অ্যাপেক্স মেডিকেল ও ভার্সিটি ভর্তি কোচিং', 'apex-coaching', 'coaching', NULL, NULL, 'Farmgate, Dhaka-1215', 'ফার্মগেট, ঢাকা-১২১৫', 'Dhaka', 'Tejgaon', '01788326333', 'contact@apexcoaching.bd', 'https://mehediit.com', 0, 0, 0, '2026', NULL, '৳');

-- 2. RBAC USERS
INSERT OR REPLACE INTO users (id, tenant_id, username, email, phone, password_hash, role, name, name_bn, is_active) VALUES
('usr-super-01', 'tenant-school-01', 'superadmin', 'admin@mehediit.com', '01788326333', 'admin1234', 'super_admin', 'System Super Admin (Mehedi IT)', 'সিস্টেম সুপার অ্যাডমিন', 1),
('usr-prin-school', 'tenant-school-01', 'principal_sch', 'principal@agranischool.edu.bd', '01711223301', 'admin1234', 'admin', 'Principal Mohammad Alamgir', 'অধ্যক্ষ মোহাম্মদ আলমগীর', 1),
('usr-acc-school', 'tenant-school-01', 'accounts_sch', 'accounts@agranischool.edu.bd', '01711223302', 'admin1234', 'accountant', 'Kazi Shafiqul Islam', 'কাজী শফিকুল ইসলাম', 1),
('usr-prin-mad', 'tenant-madrasa-01', 'principal', 'principal@eduangon.com', '01711223344', 'admin1234', 'admin', 'Muhtamim Maulana Abdur Rahman', 'মুহতামিম মাওলানা আব্দুর রহমান', 1),
('usr-ward-mad', 'tenant-madrasa-01', 'warden', 'ustad@eduangon.com', '01711998877', 'admin1234', 'hostel_warden', 'Ustad Qari Zakir Hossain', 'উস্তাদ ক্বারী জাকির হোসেন', 1),
('usr-coach-01', 'tenant-coaching-01', 'coach_director', 'coaching@eduangon.com', '01811554433', 'admin1234', 'teacher', 'Dr. Tanvir Ahmed (DMC)', 'ডা. তানভীর আহমেদ', 1),
('usr-guard-01', 'tenant-school-01', 'guardian', 'guardian@eduangon.com', '01511332211', 'admin1234', 'guardian', 'Advocate Kabir Ahmed', 'অ্যাডভোকেট কবির আহমেদ', 1);

-- 3. ACADEMIC SESSIONS
INSERT OR REPLACE INTO academic_sessions (id, tenant_id, name, name_bn, start_date, end_date, is_current) VALUES
('session-school-2026', 'tenant-school-01', 'Academic Session 2026 (NCTB)', 'শিক্ষাবর্ষ ২০২৬ (এনসিটিবি)', '2026-01-01', '2026-12-31', 1),
('session-madrasa-2026', 'tenant-madrasa-01', 'Academic Session 2026-2027 (1448 Hijri)', 'শিক্ষাবর্ষ ২০২৬-২০২৭ (১৪৪৮ হিজরি)', '2026-01-01', '2026-12-31', 1),
('session-coaching-2026', 'tenant-coaching-01', 'Medical Admission Session 2026', 'মেডিকেল ভর্তি সেশন ২০২৬', '2026-06-01', '2026-12-31', 1);

-- 4. CLASSES & ACADEMIC UNITS
INSERT OR REPLACE INTO classes (id, tenant_id, name, name_bn, numeric_level, stream, shift, sort_order) VALUES
('cls-sch-10', 'tenant-school-01', 'Class 10 (Science)', 'দশম শ্রেণি (বিজ্ঞান শাখা)', 10, 'science', 'morning', 1),
('cls-sch-09', 'tenant-school-01', 'Class 9 (Science)', 'নবম শ্রেণি (বিজ্ঞান শাখা)', 9, 'science', 'day', 2),
('cls-mad-hifz', 'tenant-madrasa-01', 'Hifzul Quran Department', 'হিফজুল কুরআন বিভাগ', 0, 'hifz', 'morning', 1),
('cls-mad-mishkat', 'tenant-madrasa-01', 'Mishkat Sharif (Class 13)', 'মিশকাত শরীফ (দাওরা-এ-হাদীস প্রস্তুতি)', 13, 'kitab', 'morning', 2),
('cls-coa-dmc', 'tenant-coaching-01', 'DMC Dreamers Medical Batch', 'ডিএমসি ড্রিমার্স মেডিকেল ব্যাচ', 12, 'science', 'morning', 1);

-- 5. SECTIONS
INSERT OR REPLACE INTO sections (id, tenant_id, class_id, name, name_bn, capacity) VALUES
('sec-sch-10a', 'tenant-school-01', 'cls-sch-10', 'Section Padma (Morning)', 'শাখা পদ্মা (প্রভাতি)', 50),
('sec-sch-09a', 'tenant-school-01', 'cls-sch-09', 'Section Meghna (Day)', 'শাখা মেঘনা (দিবা)', 50),
('sec-mad-hifza', 'tenant-madrasa-01', 'cls-mad-hifz', 'Sabaq Group A', 'সবক গ্রুপ ক', 30),
('sec-coa-med1', 'tenant-coaching-01', 'cls-coa-dmc', 'VIP Intensive Morning Batch', 'ভিআইপি ইনটেনসিভ মর্নিং ব্যাচ', 45);

-- 6. STUDENTS
INSERT OR REPLACE INTO students (
  id, tenant_id, student_id_number, name, name_bn, class_id, section_id, roll_number,
  date_of_birth, gender, blood_group, father_name, father_phone, present_address, is_residential, status
) VALUES
('std-sch-001', 'tenant-school-01', 'SCH-2026-101', 'Nusrat Jahan Tanha', 'নুসরাত জাহান তানহা', 'cls-sch-10', 'sec-sch-10a', 1, '2010-02-15', 'female', 'A+', 'Engineer Aminul Haque', '01811554433', 'Chawkbazar, Chattogram', 0, 'active'),
('std-sch-002', 'tenant-school-01', 'SCH-2026-102', 'Ahsan Habib Sifat', 'আহসান হাবিব সিফাত', 'cls-sch-10', 'sec-sch-10a', 2, '2009-11-28', 'male', 'B+', 'Dr. Tariqul Islam', '01911443322', 'Panchlaish, Chattogram', 0, 'active'),
('std-mad-001', 'tenant-madrasa-01', 'MAD-2026-001', 'Abdullah Al Mahmud', 'আব্দুল্লাহ আল মাহমুদ', 'cls-mad-hifz', 'sec-mad-hifza', 1, '2012-05-14', 'male', 'B+', 'Maulana Rafiqul Islam', '01711223344', 'Room 101, Darul Arqam Hostel, Lalbagh', 1, 'active'),
('std-mad-002', 'tenant-madrasa-01', 'MAD-2026-002', 'Tawhidul Islam', 'তৌহিদুল ইসলাম', 'cls-mad-hifz', 'sec-mad-hifza', 2, '2013-08-20', 'male', 'O+', 'Abdur Rahim', '01711998877', 'Room 101, Darul Arqam Hostel, Lalbagh', 1, 'active'),
('std-coa-001', 'tenant-coaching-01', 'COA-2026-501', 'Farhana Yasmin', 'ফারহানা ইয়াসমিন', 'cls-coa-dmc', 'sec-coa-med1', 1, '2007-04-12', 'female', 'AB+', 'Advocate Kabir Ahmed', '01511332211', 'Farmgate, Dhaka', 0, 'active');

-- 7. ATTENDANCE PUNCH LOGS
INSERT OR REPLACE INTO attendance (id, tenant_id, student_id, date, status, check_in_time, method, device_id) VALUES
('att-001', 'tenant-school-01', 'std-sch-001', date('now'), 'present', '07:45 AM', 'biometric', 'BIO-SCHOOL-GATE'),
('att-002', 'tenant-school-01', 'std-sch-002', date('now'), 'present', '07:50 AM', 'rfid', 'RFID-SCHOOL-01'),
('att-003', 'tenant-madrasa-01', 'std-mad-001', date('now'), 'present', '05:30 AM', 'biometric', 'BIO-MADRASA-F1'),
('att-004', 'tenant-madrasa-01', 'std-mad-002', date('now'), 'present', '05:35 AM', 'rfid', 'RFID-MADRASA-01'),
('att-005', 'tenant-coaching-01', 'std-coa-001', date('now'), 'present', '08:00 AM', 'manual', 'TERMINAL-POS-01');

-- 8. SCHOOL BUS FLEET & TRANSPORT (SCHOOL EDITION ONLY)
INSERT OR REPLACE INTO transport_routes (
  id, tenant_id, route_name, route_name_bn, vehicle_number, driver_name, driver_phone,
  capacity, monthly_fee, pickup_points, departure_time, status
) VALUES
('rt-sch-01', 'tenant-school-01', 'Route 01: Chawkbazar - GEC - Agrabad', 'রুট ০১: চকবাজার - জিইসি - আগ্রাবাদ', 'চট্ট মেট্রো-চ ১১-৪৫২১', 'মো. রফিকুল ইসলাম', '01712-345678', 45, 2500.0, 'চকবাজার, জিইসি মোড়, টাইগারপাস, আগ্রাবাদ', '06:45 AM', 'active'),
('rt-sch-02', 'tenant-school-01', 'Route 02: Bahaddarhat - Muradpur - Campus', 'রুট ০২: বহদ্দারহাট - মুরাদপুর - ক্যাম্পাস', 'চট্ট মেট্রো-চ ১৫-৯৮২৩', 'মো. জাহাঙ্গীর আলম', '01819-876543', 40, 2000.0, 'বহদ্দারহাট বাস টার্মিনাল, মুরাদপুর, চকবাজার মোড়', '07:00 AM', 'active');

INSERT OR REPLACE INTO transport_members (id, tenant_id, route_id, student_id, pickup_point, status) VALUES
('tm-sch-01', 'tenant-school-01', 'rt-sch-01', 'std-sch-001', 'জিইসি মোড়', 'active'),
('tm-sch-02', 'tenant-school-01', 'rt-sch-02', 'std-sch-002', 'মুরাদপুর', 'active');

-- 9. CERTIFICATES & BANBEIS COMPLIANCE (SCHOOL EDITION ONLY)
INSERT OR REPLACE INTO certificates (
  id, tenant_id, certificate_type, certificate_no, student_id, issue_date, gpa, conduct, reason, status
) VALUES
('cert-sch-01', 'tenant-school-01', 'testimonial', 'TEST-2026-0412', 'std-sch-001', '2026-07-20', 5.00, 'Excellent & Moral Character', 'Completed SSC Examination', 'issued'),
('cert-sch-02', 'tenant-school-01', 'transfer', 'TC-2026-0891', 'std-sch-002', '2026-07-15', 4.85, 'Satisfactory', 'Guardian Job Relocation', 'issued');

-- 10. ABASHIK DORMITORIES & HUJRAS (MADRASA EDITION ONLY)
INSERT OR REPLACE INTO dormitories (
  id, tenant_id, building_name, building_name_bn, floor_number, room_number, room_name_bn,
  total_beds, warden_name, warden_phone, status
) VALUES
('dorm-mad-101', 'tenant-madrasa-01', 'Darul Arqam Residential Hall', 'দারুল আরকাম আবাসিক হল', 1, 'Hujra 101', 'হুজরা ১০১', 8, 'মাওলানা ক্বারী হাবিবুল্লাহ', '01711-223344', 'full'),
('dorm-mad-102', 'tenant-madrasa-01', 'Darul Arqam Residential Hall', 'দারুল আরকাম আবাসিক হল', 1, 'Hujra 102', 'হুজরা ১০২', 8, 'মাওলানা ক্বারী হাবিবুল্লাহ', '01711-223344', 'active'),
('dorm-mad-201', 'tenant-madrasa-01', 'Darul Hadith Residential Hall', 'দারুল হাদিস ভবন', 2, 'Hujra 201', 'হুজরা ২০১', 10, 'মুফতী মাহমুদ হাসান', '01819-776655', 'active');

INSERT OR REPLACE INTO bed_allocations (id, tenant_id, dormitory_id, bed_number, student_id, status) VALUES
('bed-01', 'tenant-madrasa-01', 'dorm-mad-101', 'Bed 101-A', 'std-mad-001', 'occupied'),
('bed-02', 'tenant-madrasa-01', 'dorm-mad-101', 'Bed 101-B', 'std-mad-002', 'occupied');

-- 11. HIFZ 4-STAGE TRACKER LOGS (MADRASA EDITION ONLY)
INSERT OR REPLACE INTO hifz_logs (
  id, tenant_id, student_id, date, stage, surah_number, surah_name, surah_name_bn,
  ayah_from, ayah_to, juz_number, page_from, page_to, quality_rating, tajweed_score,
  fluency_score, mistakes, teacher_notes, status
) VALUES
('hifz-log-01', 'tenant-madrasa-01', 'std-mad-001', date('now'), 'sabaq', 17, 'Al-Isra', 'বনী ইসরাঈল', 1, 22, 15, 282, 283, 5, 95, 92, 0, 'Excellent Tajweed and clear Makhraj pronunciation.', 'completed'),
('hifz-log-02', 'tenant-madrasa-01', 'std-mad-002', date('now'), 'sabqi', 7, 'Al-Araf', 'আল-আরাফ', 1, 40, 9, 151, 155, 4, 85, 80, 2, 'Requires revision on Sabqi Surah Al-Araf.', 'in_progress');

-- 12. ISLAMIC LILLAH & ZAKAT FUND ACCOUNTS (MADRASA EDITION ONLY)
INSERT OR REPLACE INTO fund_accounts (id, tenant_id, name, name_bn, type, balance) VALUES
('fund-zakat-01', 'tenant-madrasa-01', 'Lillah Yateem & Zakat Fund (Restricted)', 'লিল্লাহ বোডিং ও যাকাত তহবিল (শরীয়ত নির্ধারিত)', 'zakat', 485000.00),
('fund-general-01', 'tenant-madrasa-01', 'General Administrative Fund (Aam)', 'সাধারণ ও প্রশাসনিক তহবিল (আম ফান্ড)', 'general', 265000.00);

INSERT OR REPLACE INTO fund_transactions (
  id, tenant_id, account_id, type, amount, category, donor_name, donor_phone,
  description, receipt_number, transaction_date
) VALUES
('ft-001', 'tenant-madrasa-01', 'fund-zakat-01', 'credit', 25000.00, 'zakat', 'Alhaj Nurul Islam', '01711889900', 'Annual Ramadan Zakat for Yateemkhana food distribution', 'ZKT-2026-0014', date('now')),
('ft-002', 'tenant-madrasa-01', 'fund-general-01', 'credit', 10000.00, 'general_donation', 'Dr. Mahmudul Hasan', '01811776655', 'Madrasa campus computer lab electricity maintenance donation', 'GEN-2026-0029', date('now'));

-- 13. RESIDENTIAL MESS DAILY BAZAR (MADRASA EDITION ONLY)
INSERT OR REPLACE INTO mess_daily_bazar (
  id, tenant_id, date, item_name, item_name_bn, quantity, unit, unit_price,
  total_cost, meal_type, boarder_count, per_head_cost
) VALUES
('bazar-001', 'tenant-madrasa-01', date('now'), 'Miniket Rice & Fish', 'মিনিকেট চাল ও রুই মাছ', 25.0, 'kg', 276.0, 6900.00, 'lunch', 115, 60.00);

-- 14. RESIDENTIAL OUT-PASS (MADRASA EDITION ONLY)
INSERT OR REPLACE INTO out_passes (
  id, tenant_id, student_id, pass_type, reason, reason_bn, destination,
  guardian_name, guardian_phone, guardian_verified, guardian_otp, requested_date,
  departure_time, expected_return, status
) VALUES
('pass-001', 'tenant-madrasa-01', 'std-mad-001', 'weekend', 'Family religious gathering and cousin wedding ceremony', 'পারিবারিক অনুষ্ঠান ও দাওয়াত', 'Home Visit (Narayanganj)', 'Maulana Rafiqul Islam', '01711223344', 1, '592814', date('now'), '02:00 PM', '06:00 PM', 'approved');

-- 15. COACHING BATCHES & OMR EVALUATIONS (COACHING EDITION ONLY)
INSERT OR REPLACE INTO batches (
  id, tenant_id, name, name_bn, target_exam, start_date, end_date, schedule,
  max_students, enrolled_count, fee_amount, is_active
) VALUES
('batch-dmc-01', 'tenant-coaching-01', 'Medical Target DMC VIP Batch', 'মেডিকেল টার্গেট ডিএমসি ভিআইপি ব্যাচ', 'Medical Admission Test 2026', '2026-06-01', '2026-12-15', 'Sat-Mon-Wed 8:00 AM', 50, 42, 18500.00, 1),
('batch-buet-01', 'tenant-coaching-01', 'BUET Engineering Intensive Batch', 'বুয়েট ইঞ্জিনিয়ারিং ইনটেনসিভ ব্যাচ', 'BUET Admission Test 2026', '2026-06-01', '2026-12-15', 'Sun-Tue-Thu 10:00 AM', 45, 38, 19500.00, 1);

INSERT OR REPLACE INTO omr_evaluations (
  id, tenant_id, batch_id, exam_name, student_id, total_questions, correct_answers,
  wrong_answers, skipped, positive_marks, negative_marks, net_score, rank
) VALUES
('omr-001', 'tenant-coaching-01', 'batch-dmc-01', 'Medical Model Test 05 (Biology & Chemistry)', 'std-coa-001', 100, 92, 5, 3, 92.0, 1.25, 90.75, 1);

INSERT OR REPLACE INTO lecture_sheets (
  id, tenant_id, title, subject, batch_id, total_stock, distributed, remaining, price_per_unit
) VALUES
('sht-001', 'tenant-coaching-01', 'Medical Biology Sheet 08: Human Physiology', 'Biology', 'batch-dmc-01', 500, 358, 142, 45.0),
('sht-002', 'tenant-coaching-01', 'Chemistry Special: Organic Reaction Mechanisms', 'Chemistry', 'batch-dmc-01', 500, 415, 85, 50.0);

-- 16. FEE HEADS & FEE COLLECTIONS
INSERT OR REPLACE INTO fee_heads (id, tenant_id, name, name_bn, amount, frequency) VALUES
('fee-head-monthly-sch', 'tenant-school-01', 'Monthly Tuition Fee', 'মাসিক বেতন', 2000.00, 'monthly'),
('fee-head-transport-sch', 'tenant-school-01', 'School Bus Route 01 Transport Fee', 'বাস পরিবহন ফি', 2500.00, 'monthly'),
('fee-head-mess-mad', 'tenant-madrasa-01', 'Residential Food & Hostel Fee', 'আবাসিক খোরাকি ও ছাত্রাবাস ফি', 3500.00, 'monthly'),
('fee-head-coaching-full', 'tenant-coaching-01', 'Medical Admission Full Course Fee', 'মেডিকেল ফুল কোর্স ফি', 18500.00, 'one_time');

INSERT OR REPLACE INTO fee_collections (
  id, tenant_id, student_id, fee_head_id, amount, discount, fine, paid_amount,
  payment_method, transaction_id, receipt_number, month, year, status
) VALUES
('fc-sch-001', 'tenant-school-01', 'std-sch-001', 'fee-head-monthly-sch', 2000.00, 0.00, 0.00, 2000.00, 'bkash', 'TRX-BK-9882194', 'RCP-2026-0081', 'November', '2026', 'paid'),
('fc-mad-001', 'tenant-madrasa-01', 'std-mad-001', 'fee-head-mess-mad', 3500.00, 500.00, 0.00, 3000.00, 'nagad', 'TRX-NG-4471920', 'RCP-2026-0082', 'November', '2026', 'paid'),
('fc-coa-001', 'tenant-coaching-01', 'std-coa-001', 'fee-head-coaching-full', 18500.00, 0.00, 0.00, 18500.00, 'bkash', 'TRX-BK-1102948', 'RCP-2026-0083', 'November', '2026', 'paid');

-- ===================== WEBSITE CONFIGS & NOTICES =====================
INSERT OR IGNORE INTO website_configs (
  id, tenant_id, website_category, active_layout, institution_name, institution_name_bn,
  eiin_code, board_code, head_name, head_title, head_message, hotline, email, address, address_bn,
  notices_json, gallery_json, feature_toggles, is_published
) VALUES
(
  'web-cfg-school', 'tenant-school-01', 'high-school', 1,
  'Agrani Model High School & College', 'অগ্রণী মডেল উচ্চ বিদ্যালয় ও কলেজ',
  '108421', 'Dhaka Board (Code: 1204)', 'Prof. Md. Shamsul Haque', 'Principal',
  'We are committed to nurturing scientific curiosity, moral integrity, and NCTB academic excellence for every student.',
  '+880 1788-326333', 'info@agranimodel.edu.bd', 'House 12, Road 04, Dhanmondi, Dhaka-1205', 'বাড়ি ১২, রোড ০৪, ধানমন্ডি, ঢাকা-১২০৫',
  '[{"id":"n1","title":"SSC 2026 Model Test Routine Published","date":"2026-07-28","tag":"Exam"},{"id":"n2","title":"Digital Lottery Admission Result Notice","date":"2026-07-25","tag":"Admission"}]',
  '[]', '{"onlineAdmission":true,"resultLookup":true,"admitCard":true,"bkashPayment":true}', 1
),
(
  'web-cfg-madrasa', 'tenant-madrasa-01', 'qawmi-madrasah', 1,
  'Jamia Islamia Darul Uloom Madrasa & Yateemkhana', 'জামিয়া ইসলামিয়া দারুল উলূম মাদরাসা ও এতিমখানা',
  '412090', 'Befaq Code: 4120', 'Maulana Mufti Abdur Rahman', 'Muhtamim',
  'Dedicated to authentic Dars-e-Nizami scholarship, Hifzul Quran perfection, and compassionate residential care for Yateem students.',
  '+880 1788-326333', 'contact@darululoom.edu.bd', 'Mirpur-11, Pallabi, Dhaka-1216', 'মিরপুর-১১, পল্লবী, ঢাকা-১২১৬',
  '[{"id":"m1","title":"Befaq 1448 Hijri Registration Deadline","date":"2026-07-29","tag":"Befaq"},{"id":"m2","title":"Lillah Boarding & Zakat Distribution Report","date":"2026-07-24","tag":"Lillah"}]',
  '[]', '{"onlineAdmission":true,"resultLookup":true,"admitCard":true,"bkashPayment":true}', 1
),
(
  'web-cfg-coaching', 'tenant-coaching-01', 'coaching', 1,
  'Apex Medical & University Admission Coaching', 'অ্যাপেক্স মেডিকেল ও ভার্সিটি ভর্তি কোচিং',
  'COACH-104', 'Center Code: 104', 'Dr. Tanvir Ahmed', 'Executive Director',
  'Empowering admission aspirants with OMR precision testing, central multi-branch merit tracking, and top university mentorship.',
  '+880 1788-326333', 'admissions@apexcoaching.edu.bd', '32 Green Road, Farmgate, Dhaka-1215', '৩২ গ্রীন রোড, ফার্মগেট, ঢাকা-১২১৫',
  '[{"id":"c1","title":"Medical & DU Ka Unit OMR Merit List Published","date":"2026-07-30","tag":"OMR Result"},{"id":"c2","title":"Free Orientation Seminar for HSC-26 Batch","date":"2026-07-26","tag":"Seminar"}]',
  '[]', '{"onlineAdmission":true,"resultLookup":true,"admitCard":true,"bkashPayment":true}', 1
);

INSERT OR IGNORE INTO website_notices (id, tenant_id, title, title_bn, category, published_date, is_pinned) VALUES
('wn-01', 'tenant-school-01', 'Annual Science Fair & ICT Olympiad 2026', 'বার্ষিক বিজ্ঞান মেলা ও আইসিটি অলিম্পিয়াড ২০২৬', 'academic', '2026-07-30', 1),
('wn-02', 'tenant-school-01', 'Half-Yearly Exam Admit Card Collection', 'অর্ধবার্ষিক পরীক্ষার প্রবেশপত্র সংগ্রহ বিজ্ঞপ্তি', 'exam', '2026-07-28', 0),
('wn-03', 'tenant-madrasa-01', 'New Hifz & Kitab Department Admission Open', 'নতুন হিফজ ও কিতাব বিভাগে ভর্তি চলছে (১৪৪৮ হিজরি)', 'admission', '2026-07-30', 1),
('wn-04', 'tenant-madrasa-01', 'Special Dua & Zakat Iftar Mahfil', 'বিশেষ দোয়া ও যাকাত ফান্ড বার্ষিক প্রতিবেদন', 'lillah', '2026-07-27', 0),
('wn-05', 'tenant-coaching-01', 'Weekly OMR Model Test #14 Central Merit List', 'সাপ্তাহিক ওএমআর মডেল টেস্ট #১৪ কেন্দ্রীয় মেধাতালিকা', 'result', '2026-07-30', 1);

INSERT OR IGNORE INTO website_sections (
  tenant_id, identity_json, messages_json, committee_json, teachers_json, stats_json, visibility_toggles_json
) VALUES
(
  'tenant-school-01',
  '{"nameBn":"চট্টগ্রাম মিউনিসিপ্যাল মডেল স্কুল এন্ড কলেজ","nameEn":"Chattogram Municipal Model School & College","sloganBn":"শিক্ষা, শৃঙ্খলা ও নৈতিকতার আলোকবর্তিকা","sloganEn":"Beacon of Education, Discipline & Morality","established":"১৮৮০ খ্রি.","upazilaDistrictBn":"চকবাজার, চট্টগ্রাম","upazilaDistrictEn":"Chawkbazar, Chattogram","eiin":"১০৪২৮৫","instituteCode":"৪২১৫","mpoCode":"২৩০৪১২০","hotline":"০৩১-২৮৬৩০৫৫ / ০১৭৮৮-৩২৬৩৩৩","email":"info@cmms.edu.bd"}',
  '{"chairmanNameBn":"আলহাজ্ব মো. রেজাউল করিম চৌধুরী","chairmanNameEn":"Alhaj Md. Rezaul Karim Chowdhury","chairmanTitleBn":"সভাপতি, পরিচালনা পর্ষদ","chairmanTitleEn":"Chairman, Governing Body","chairmanMsgBn":"চট্টগ্রাম সিটি কর্পোরেশন পরিচালিত এই ঐতিহ্যবাহী বিদ্যাপীঠ আধুনিক ও ডিজিটাল শিক্ষায় অগ্রণী ভূমিকা পালন করে আসছে।","chairmanMsgEn":"This historic institution under Chattogram City Corporation continues to pioneer modern digital education.","headNameBn":"অধ্যক্ষ প্রফেসর মো. শামসুল হক","headNameEn":"Principal Prof. Md. Shamsul Haque","headTitleBn":"প্রধান শিক্ষক / অধ্যক্ষ","headTitleEn":"Principal & Headmaster","headQualBn":"এম.এসসি (পদার্থবিজ্ঞান), বি.এড","headMsgBn":"আমাদের লক্ষ্য প্রতিটি শিক্ষার্থীকে একুশ শতকের বিজ্ঞানমনস্ক, দেশপ্রেমিক ও নৈতিকতাসম্পন্ন সুনাগরিক হিসেবে গড়ে তোলা।","headMsgEn":"Our mission is to nurture every student into a scientifically minded, patriotic, and ethical citizen."}',
  '[{"nameBn":"আলহাজ্ব মো. রেজাউল করিম চৌধুরী","roleBn":"সভাপতি (চট্টগ্রাম সিটি কর্পোরেশন)","phone":"০১৭১১-০০০০০১"},{"nameBn":"অধ্যক্ষ প্রফেসর মো. শামসুল হক","roleBn":"সদস্য সচিব ও প্রধান শিক্ষক","phone":"০১৭৮৮-৩২৬৩৩৩"},{"nameBn":"জনাব মো. নুরুল আবছার","roleBn":"অভিভাবক প্রতিনিধি","phone":"০১৮১৯-০০০০০২"}]',
  '[{"nameBn":"জনাব মো. কামরুল ইসলাম","designationBn":"সহকারী প্রধান শিক্ষক","subjectBn":"গণিত ও উচ্চতর গণিত","mpo":"MPO-10421"},{"nameBn":"মিসেস শামীমা আক্তার","designationBn":"সিনিয়র শিক্ষিকা","subjectBn":"বাংলা ও সাহিত্য","mpo":"MPO-10422"},{"nameBn":"জনাব তানভীর আহমেদ","designationBn":"প্রভাষক (আইসিটি)","subjectBn":"তথ্য ও যোগাযোগ প্রযুক্তি","mpo":"MPO-10423"}]',
  '{"totalStudents":"২,৪৫০","boys":"১,৩২০","girls":"১,১৩০","teachers":"৬৮","classrooms":"৪২","passRate":"৯৯.৪%","gpa5Count":"২১৮"}',
  '{"apaCharter":true,"emergencyBanner":true,"govtLinks":true,"zakatBox":false,"onlineAdmission":true,"resultLookup":true,"gallery":true}'
),
(
  'tenant-madrasa-01',
  '{"nameBn":"জামিয়া ইসলামিয়া দারুল উলূম মাদরাসা ও এতিমখানা","nameEn":"Jamia Islamia Darul Uloom Madrasa & Yateemkhana","sloganBn":"ইলমে ওহীর বিশুদ্ধ চর্চা ও আদর্শ মানুষ গড়ার কেন্দ্র","sloganEn":"Center for Authentic Islamic Scholarship & Character","established":"১৯৮৫ খ্রি.","upazilaDistrictBn":"হাটহাজারী রোড, মুরাদপুর, চট্টগ্রাম","upazilaDistrictEn":"Muradpur, Chattogram","eiin":"৪১২০৯০","instituteCode":"বেফাক কোড: ৪১২০","mpoCode":"কওমি / লিল্লাহ বোর্ডিং","hotline":"০১৭৮৮-৩২৬৩৩৩","email":"contact@darululoomctg.edu.bd"}',
  '{"chairmanNameBn":"আলহাজ্ব মাওলানা মুফতি আবদুর রহমান","chairmanNameEn":"Maulana Mufti Abdur Rahman","chairmanTitleBn":"মুহতামিম ও শায়খুল হাদীস","chairmanTitleEn":"Muhtamim & Shaikhul Hadith","chairmanMsgBn":"দারসে নেযামী, হিফজুল কুরআন এবং এতিম ও লিল্লাহ বোর্ডিংয়ের শিক্ষার্থীদের সুন্নাহ মোতাবেক গড়ে তোলাই আমাদের ব্রত।","chairmanMsgEn":"Dedicated to Dars-e-Nizami, Hifzul Quran, and compassionate residential care for Yateem students.","headNameBn":"মাওলানা ক্বারী মাহমুদুল হাসান","headNameEn":"Maulana Qari Mahmudul Hasan","headTitleBn":"নাযিমে তা''লীমাত (শিক্ষা সচিব)","headTitleEn":"Nazim-e-Talimat","headQualBn":"দাওরায়ে হাদীস, তাখাসসুস ফিল ফিকহ","headMsgBn":"প্রতিদিন সবক, সবক পাড়া ও আম্মুখতা নিয়মিত তদারকির মাধ্যমে আন্তর্জাতিক মানের হাফেজ ও আলেম তৈরি করা হচ্ছে।","headMsgEn":"Daily Sabaq and Ammokhta supervision ensuring excellence in Hifz and Kitab studies."}',
  '[{"nameBn":"আলহাজ্ব মাওলানা মুফতি আবদুর রহমান","roleBn":"মুহতামিম ও সভাপতি","phone":"০১৭৮৮-৩২৬৩৩৩"},{"nameBn":"আলহাজ্ব মো. আবদুল মালেক","roleBn":"প্রধান দাতা ও মোতওয়াল্লী","phone":"০১৮১১-০০০০০৫"}]',
  '[{"nameBn":"মাওলানা মুফতি আবদুর রহমান","designationBn":"শায়খুল হাদীস","subjectBn":"সহীহ বুখারী ও তিরমিযী","mpo":"স্থায়ী"},{"nameBn":"মাওলানা ক্বারী মাহমুদুল হাসান","designationBn":"প্রধান ক্বারী ও হিফজ ওস্তাদ","subjectBn":"হিফজুল কুরআন ও তাজবীদ","mpo":"স্থায়ী"}]',
  '{"totalStudents":"১,৪৫০","boys":"১,৪৫০","girls":"০","teachers":"৪৫","classrooms":"২৮","passRate":"১০০% (বেফাক)","gpa5Count":"৯২ মুমতাজ"}',
  '{"apaCharter":true,"emergencyBanner":true,"govtLinks":true,"zakatBox":true,"onlineAdmission":true,"resultLookup":true,"gallery":true}'
),
(
  'tenant-coaching-01',
  '{"nameBn":"অ্যাপেক্স মেডিকেল ও ভার্সিটি ভর্তি কোচিং","nameEn":"Apex Medical & University Admission Coaching","sloganBn":"ডিএমসি, বুয়েট ও ঢাকা বিশ্ববিদ্যালয়ে ভর্তির বিশ্বস্ত সোপান","sloganEn":"Your Trusted Pathway to DMC, BUET & Dhaka University","established":"২০১৪ খ্রি.","upazilaDistrictBn":"চকবাজার ও জিইসি মোড়, চট্টগ্রাম","upazilaDistrictEn":"Chawkbazar & GEC, Chattogram","eiin":"COACH-১০৪","instituteCode":"সেন্টার কোড: ১০৪","mpoCode":"সেন্ট্রাল ওএমআর হাব","hotline":"০১৭৮৮-৩২৬৩৩৩","email":"admissions@apexcoaching.edu.bd"}',
  '{"chairmanNameBn":"ডা. তানভীর আহমেদ","chairmanNameEn":"Dr. Tanvir Ahmed","chairmanTitleBn":"নির্বাহী পরিচালক","chairmanTitleEn":"Executive Director","chairmanMsgBn":"নিয়মিত ওএমআর নেগেটিভ মার্কিং পরীক্ষা এবং কেন্দ্রীয় মেধাতালিকার মাধ্যমে শিক্ষার্থীদের চূড়ান্ত ভর্তি প্রস্তুতি নিশ্চিত করা হয়।","chairmanMsgEn":"Ensuring top university admission success through weekly OMR negative marking tests and central merit ranking.","headNameBn":"ইঞ্জিনিয়ার নাফিসা চৌধুরী","headNameEn":"Engr. Nafisa Chowdhury","headTitleBn":"একাডেমিক কো-অর্ডিনেটর","headTitleEn":"Academic Coordinator","headQualBn":"বি.এসসি (বুয়েট সিএসই)","headMsgBn":"প্রতিটি লেকচারের সাথে এক্সক্লুসিভ প্রিন্টেড লেকচার শিট ও তাৎক্ষণিক ডাউট-সলভিং ডেস্ক রয়েছে।","headMsgEn":"Every lecture includes exclusive printed sheets and dedicated doubt-solving support."}',
  '[{"nameBn":"ডা. তানভীর আহমেদ","roleBn":"নির্বাহী পরিচালক (ডিএমসি)","phone":"০১৭৮৮-৩২৬৩৩৩"}]',
  '[{"nameBn":"ডা. ফারহান সাদিক","designationBn":"সিনিয়র বায়োলজি ফ্যাকাল্টি","subjectBn":"মেডিকেল বায়োলজি ও জিকে","mpo":"DMC-Batch"},{"nameBn":"ইঞ্জিনিয়ার রাফিউল করিম","designationBn":"পদার্থবিজ্ঞান ও গণিত ফ্যাকাল্টি","subjectBn":"বুয়েট ও ইঞ্জিনিয়ারিং","mpo":"BUET-Batch"}]',
  '{"totalStudents":"৯৮০","boys":"৫২০","girls":"৪৬০","teachers":"৩২","classrooms":"১৮","passRate":"৪১২+ মেডিকেল","gpa5Count":"২৮০+ বুয়েট"}',
  '{"apaCharter":false,"emergencyBanner":true,"govtLinks":true,"zakatBox":false,"onlineAdmission":true,"resultLookup":true,"gallery":true}'
);
