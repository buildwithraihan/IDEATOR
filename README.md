# IDEATOR Control

Professional mobile event management platform for conferences, expos, and large-scale events.

## Stack

- **Frontend**: React Native (Expo)
- **Backend**: Node.js + Express
- **Database**: PostgreSQL

## Project Structure

```
ideator-control/
├── app/          # React Native Expo app
└── server/       # Node.js API server
```

## Setup

### Database
```bash
psql -U postgres -c "CREATE DATABASE ideator_control;"
psql -U postgres -d ideator_control -f server/src/db/schema.sql
```

### Backend
```bash
cd server
cp .env.example .env   # fill in your DB credentials and JWT secret
npm install
npm run dev
```

### Frontend
```bash
cd app
npm install
npx expo start
```

## Default Credentials
Create an admin user directly in the DB:
```sql
INSERT INTO users (name, email, password, role)
VALUES ('Admin', 'admin@ideator.com', '<bcrypt_hash>', 'admin');
```
Or use the `/api/admin/staff` endpoint after seeding the first admin manually.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/login | Login |
| GET | /api/delegates | List/search delegates |
| GET | /api/delegates/qr/:code | Lookup by QR |
| POST | /api/registration/confirm | Confirm registration |
| POST | /api/entry/scan | Grant entry |
| POST | /api/kit/distribute | Distribute kit |
| POST | /api/coupon/redeem | Redeem coupon |
| GET | /api/dashboard/stats | Dashboard stats |
| GET | /api/logs | Activity logs |
| POST | /api/admin/events | Create event (admin) |
| POST | /api/admin/delegates/upload | CSV import (admin) |
| POST | /api/admin/qr/generate | Generate QR codes (admin) |
| POST | /api/admin/staff | Create staff account (admin) |
