CREATE TABLE IF NOT EXISTS campaigns (
  id text PRIMARY KEY CHECK (id = 'CF-2026-01'),
  server_time timestamptz NOT NULL,
  can_begin boolean NOT NULL,
  next_application_number integer NOT NULL CHECK (next_application_number > 0)
);

-- Extend the runtime row from the first seed checkpoint without replacing it.
ALTER TABLE campaigns
  ADD COLUMN IF NOT EXISTS availability_locked boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS schedule_locked boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS results_revision integer NOT NULL DEFAULT 0 CHECK (results_revision >= 0),
  ADD COLUMN IF NOT EXISTS results_published_at timestamptz;

CREATE TABLE IF NOT EXISTS accounts (
  id text PRIMARY KEY,
  email text NOT NULL UNIQUE CHECK (email = lower(email)),
  name text NOT NULL,
  role text NOT NULL CHECK (role IN ('Executive', 'Applicant', 'Interviewer')),
  password_hash text NOT NULL
);

CREATE TABLE IF NOT EXISTS applicant_profiles (
  account_id text PRIMARY KEY REFERENCES accounts (id) ON DELETE CASCADE,
  student_name text NOT NULL,
  student_number text NOT NULL,
  faculty text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL
);

-- Keep the input timestamp strings for round trips and allow a blank draft date.
CREATE TABLE IF NOT EXISTS campaign_snapshots (
  campaign_id text REFERENCES campaigns (id) ON DELETE CASCADE,
  kind text CHECK (kind IN ('draft', 'published')),
  name text NOT NULL,
  host_club text NOT NULL,
  description text NOT NULL,
  instructions text NOT NULL,
  opens_at text NOT NULL,
  closes_at text NOT NULL,
  PRIMARY KEY (campaign_id, kind),
  CHECK (kind = 'draft' OR (opens_at <> '' AND closes_at <> ''))
);

CREATE TABLE IF NOT EXISTS departments (
  campaign_id text,
  kind text,
  id text,
  name text NOT NULL,
  sort_order integer NOT NULL CHECK (sort_order >= 0),
  PRIMARY KEY (campaign_id, kind, id),
  UNIQUE (campaign_id, kind, sort_order),
  FOREIGN KEY (campaign_id, kind) REFERENCES campaign_snapshots (campaign_id, kind) ON DELETE CASCADE
);

-- Stable position IDs survive edits and can be referenced by setup and intake.
CREATE TABLE IF NOT EXISTS positions (
  campaign_id text REFERENCES campaigns (id) ON DELETE CASCADE,
  id text,
  PRIMARY KEY (campaign_id, id)
);

CREATE TABLE IF NOT EXISTS snapshot_positions (
  campaign_id text,
  kind text,
  position_id text,
  department_id text NOT NULL,
  name text NOT NULL,
  quota integer CHECK (quota BETWEEN 1 AND 999),
  description text NOT NULL,
  requirements text NOT NULL,
  sort_order integer NOT NULL CHECK (sort_order >= 0),
  PRIMARY KEY (campaign_id, kind, position_id),
  UNIQUE (campaign_id, kind, department_id, sort_order),
  FOREIGN KEY (campaign_id, position_id) REFERENCES positions (campaign_id, id),
  FOREIGN KEY (campaign_id, kind, department_id)
    REFERENCES departments (campaign_id, kind, id) ON DELETE CASCADE,
  CHECK (kind = 'draft' OR quota IS NOT NULL)
);

CREATE TABLE IF NOT EXISTS rooms (
  id text PRIMARY KEY,
  name text NOT NULL
);

CREATE TABLE IF NOT EXISTS interview_setups (
  campaign_id text PRIMARY KEY REFERENCES campaigns (id) ON DELETE CASCADE,
  interview_date date NOT NULL,
  start_time time NOT NULL,
  end_time time NOT NULL,
  duration_minutes integer NOT NULL CHECK (duration_minutes IN (15, 20, 30)),
  CHECK (start_time < end_time)
);

CREATE TABLE IF NOT EXISTS campaign_rooms (
  campaign_id text REFERENCES interview_setups (campaign_id) ON DELETE CASCADE,
  room_id text REFERENCES rooms (id),
  sort_order integer NOT NULL CHECK (sort_order >= 0),
  PRIMARY KEY (campaign_id, room_id),
  UNIQUE (campaign_id, sort_order)
);

CREATE TABLE IF NOT EXISTS campaign_interviewers (
  campaign_id text REFERENCES interview_setups (campaign_id) ON DELETE CASCADE,
  interviewer_id text REFERENCES accounts (id),
  sort_order integer NOT NULL CHECK (sort_order >= 0),
  PRIMARY KEY (campaign_id, interviewer_id),
  UNIQUE (campaign_id, sort_order)
);

CREATE TABLE IF NOT EXISTS interviewer_qualifications (
  campaign_id text,
  interviewer_id text,
  position_id text,
  sort_order integer NOT NULL CHECK (sort_order >= 0),
  PRIMARY KEY (campaign_id, interviewer_id, position_id),
  UNIQUE (campaign_id, interviewer_id, sort_order),
  FOREIGN KEY (campaign_id, interviewer_id)
    REFERENCES campaign_interviewers (campaign_id, interviewer_id) ON DELETE CASCADE,
  FOREIGN KEY (campaign_id, position_id) REFERENCES positions (campaign_id, id)
);

CREATE TABLE IF NOT EXISTS interviewer_availability (
  campaign_id text,
  interviewer_id text,
  start_time time,
  end_time time NOT NULL,
  PRIMARY KEY (campaign_id, interviewer_id, start_time),
  FOREIGN KEY (campaign_id, interviewer_id)
    REFERENCES campaign_interviewers (campaign_id, interviewer_id) ON DELETE CASCADE,
  CHECK (start_time < end_time)
);

CREATE TABLE IF NOT EXISTS availability_windows (
  campaign_id text REFERENCES interview_setups (campaign_id) ON DELETE CASCADE,
  id text,
  start_time time NOT NULL,
  end_time time NOT NULL,
  PRIMARY KEY (campaign_id, id),
  UNIQUE (campaign_id, start_time, end_time),
  CHECK (start_time < end_time)
);

CREATE TABLE IF NOT EXISTS applications (
  campaign_id text REFERENCES campaigns (id) ON DELETE CASCADE,
  id text,
  applicant_id text NOT NULL REFERENCES applicant_profiles (account_id),
  position_id text NOT NULL,
  student_name text NOT NULL,
  student_number text NOT NULL,
  faculty text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  motivation text NOT NULL,
  submitted_at timestamptz NOT NULL,
  status text NOT NULL DEFAULT 'Submitted' CHECK (status IN ('Submitted', 'Shortlisted', 'Rejected', 'Withdrawn')),
  screening_revision integer NOT NULL DEFAULT 0 CHECK (screening_revision >= 0),
  applicant_reason text,
  private_note text NOT NULL DEFAULT '',
  cv_file_name text NOT NULL DEFAULT 'cv.pdf',
  cv_storage_key text NOT NULL UNIQUE,
  cv_size_bytes integer NOT NULL CHECK (cv_size_bytes BETWEEN 1 AND 5242880),
  PRIMARY KEY (campaign_id, id),
  UNIQUE (campaign_id, applicant_id, position_id),
  UNIQUE (campaign_id, id, applicant_id),
  FOREIGN KEY (campaign_id, position_id) REFERENCES positions (campaign_id, id),
  CHECK (applicant_reason IS NULL OR status = 'Rejected')
);

CREATE INDEX IF NOT EXISTS applications_campaign_position ON applications (campaign_id, position_id);

CREATE TABLE IF NOT EXISTS application_windows (
  campaign_id text,
  application_id text,
  window_id text,
  sort_order integer NOT NULL CHECK (sort_order >= 0),
  PRIMARY KEY (campaign_id, application_id, window_id),
  UNIQUE (campaign_id, application_id, sort_order),
  FOREIGN KEY (campaign_id, application_id) REFERENCES applications (campaign_id, id) ON DELETE CASCADE,
  FOREIGN KEY (campaign_id, window_id) REFERENCES availability_windows (campaign_id, id)
);

CREATE TABLE IF NOT EXISTS screening_publications (
  campaign_id text,
  application_id text,
  revision integer NOT NULL CHECK (revision >= 0),
  status text NOT NULL CHECK (status IN ('Shortlisted', 'Rejected')),
  applicant_reason text,
  PRIMARY KEY (campaign_id, application_id),
  FOREIGN KEY (campaign_id, application_id) REFERENCES applications (campaign_id, id) ON DELETE CASCADE,
  CHECK (applicant_reason IS NULL OR status = 'Rejected')
);

CREATE TABLE IF NOT EXISTS schedules (
  campaign_id text PRIMARY KEY REFERENCES campaigns (id) ON DELETE CASCADE,
  revision integer NOT NULL CHECK (revision > 0),
  interview_date date NOT NULL,
  start_time time NOT NULL,
  end_time time NOT NULL,
  CHECK (start_time < end_time)
);

-- Draft choices can reference obsolete slots, interviewers or rooms until repaired.
CREATE TABLE IF NOT EXISTS schedule_assignments (
  campaign_id text REFERENCES schedules (campaign_id) ON DELETE CASCADE,
  application_id text,
  slot_id text,
  interviewer_id text,
  room_id text,
  PRIMARY KEY (campaign_id, application_id),
  FOREIGN KEY (campaign_id, application_id) REFERENCES applications (campaign_id, id) ON DELETE CASCADE,
  CHECK (num_nonnulls(slot_id, interviewer_id, room_id) IN (0, 3))
);

CREATE TABLE IF NOT EXISTS interviews (
  campaign_id text REFERENCES schedules (campaign_id) ON DELETE CASCADE,
  id text,
  application_id text NOT NULL,
  interviewer_id text NOT NULL,
  room_id text NOT NULL,
  interview_date date NOT NULL,
  start_time time NOT NULL,
  end_time time NOT NULL,
  PRIMARY KEY (campaign_id, id),
  UNIQUE (campaign_id, application_id),
  FOREIGN KEY (campaign_id, application_id) REFERENCES applications (campaign_id, id) ON DELETE CASCADE,
  FOREIGN KEY (campaign_id, interviewer_id) REFERENCES campaign_interviewers (campaign_id, interviewer_id),
  FOREIGN KEY (campaign_id, room_id) REFERENCES campaign_rooms (campaign_id, room_id),
  CHECK (id = 'IV-' || application_id),
  CHECK (start_time < end_time)
);

CREATE INDEX IF NOT EXISTS interviews_assignee_order
  ON interviews (campaign_id, interviewer_id, interview_date, start_time, id);

CREATE TABLE IF NOT EXISTS assessments (
  campaign_id text,
  interview_id text,
  feedback text NOT NULL CHECK (char_length(feedback) BETWEEN 1 AND 2000),
  submitted_at timestamptz NOT NULL,
  PRIMARY KEY (campaign_id, interview_id),
  FOREIGN KEY (campaign_id, interview_id) REFERENCES interviews (campaign_id, id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS decisions (
  campaign_id text,
  application_id text,
  decision text CHECK (decision IN ('Pass', 'Fail')),
  case_status text CHECK (case_status IN ('Attended', 'Absent')),
  PRIMARY KEY (campaign_id, application_id),
  FOREIGN KEY (campaign_id, application_id) REFERENCES interviews (campaign_id, application_id) ON DELETE CASCADE,
  CHECK (num_nonnulls(decision, case_status) > 0)
);

CREATE TABLE IF NOT EXISTS notifications (
  campaign_id text,
  id text,
  application_id text NOT NULL,
  owner_id text NOT NULL,
  kind text NOT NULL CHECK (kind = 'resultPublished'),
  result text NOT NULL CHECK (result IN ('Pass', 'Fail')),
  created_at timestamptz NOT NULL,
  PRIMARY KEY (campaign_id, id),
  UNIQUE (campaign_id, application_id),
  FOREIGN KEY (campaign_id, application_id, owner_id)
    REFERENCES applications (campaign_id, id, applicant_id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS notifications_owner_order
  ON notifications (campaign_id, owner_id, created_at DESC, id);
