-- IDEATOR Control Database Schema

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role VARCHAR(20) NOT NULL DEFAULT 'staff' CHECK (role IN ('admin', 'staff')),
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE events (
  event_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  event_name VARCHAR(255) NOT NULL,
  event_date DATE NOT NULL,
  location VARCHAR(255),
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE delegates (
  delegate_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  event_id UUID REFERENCES events(event_id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(20),
  ticket_type VARCHAR(100) DEFAULT 'General',
  qr_code VARCHAR(255) UNIQUE NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE registrations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  delegate_id UUID REFERENCES delegates(delegate_id) ON DELETE CASCADE,
  registered BOOLEAN DEFAULT FALSE,
  registered_by UUID REFERENCES users(id),
  timestamp TIMESTAMP DEFAULT NOW()
);

CREATE TABLE entries (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  delegate_id UUID REFERENCES delegates(delegate_id) ON DELETE CASCADE,
  access_status BOOLEAN DEFAULT FALSE,
  scanned_by UUID REFERENCES users(id),
  timestamp TIMESTAMP DEFAULT NOW()
);

CREATE TABLE kits (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  delegate_id UUID REFERENCES delegates(delegate_id) ON DELETE CASCADE UNIQUE,
  kit_status BOOLEAN DEFAULT FALSE,
  distributed_by UUID REFERENCES users(id),
  timestamp TIMESTAMP DEFAULT NOW()
);

CREATE TABLE coupons (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  delegate_id UUID REFERENCES delegates(delegate_id) ON DELETE CASCADE UNIQUE,
  lunch_status BOOLEAN DEFAULT FALSE,
  dinner_status BOOLEAN DEFAULT FALSE,
  lunch_redeemed_at TIMESTAMP,
  dinner_redeemed_at TIMESTAMP
);

CREATE TABLE activity_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  delegate_id UUID REFERENCES delegates(delegate_id),
  staff_id UUID REFERENCES users(id),
  type VARCHAR(50) NOT NULL,
  message TEXT,
  timestamp TIMESTAMP DEFAULT NOW()
);

-- Indexes for fast QR lookups
CREATE INDEX idx_delegates_qr ON delegates(qr_code);
CREATE INDEX idx_delegates_event ON delegates(event_id);
CREATE INDEX idx_logs_timestamp ON activity_logs(timestamp DESC);
