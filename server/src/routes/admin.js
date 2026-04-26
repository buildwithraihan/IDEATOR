const router = require('express').Router();
const pool = require('../db/pool');
const multer = require('multer');
const csv = require('csv-parser');
const QRCode = require('qrcode');
const { v4: uuidv4 } = require('uuid');
const bcrypt = require('bcryptjs');
const fs = require('fs');
const { authenticate, requireAdmin } = require('../middleware/auth');

const upload = multer({ dest: 'uploads/' });

// POST /api/admin/events
router.post('/events', authenticate, requireAdmin, async (req, res) => {
  const { event_name, event_date, location } = req.body;
  if (!event_name || !event_date) return res.status(400).json({ message: 'event_name and event_date required' });
  try {
    const { rows } = await pool.query(
      'INSERT INTO events (event_name, event_date, location, created_by) VALUES ($1, $2, $3, $4) RETURNING *',
      [event_name, event_date, location || null, req.user.id]
    );
    res.status(201).json(rows[0]);
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
});

// POST /api/admin/delegates/upload  (CSV: name,email,phone,ticket_type)
router.post('/delegates/upload', authenticate, requireAdmin, upload.single('file'), async (req, res) => {
  const { event_id } = req.body;
  if (!req.file || !event_id) return res.status(400).json({ message: 'file and event_id required' });

  const delegates = [];
  fs.createReadStream(req.file.path)
    .pipe(csv())
    .on('data', (row) => delegates.push(row))
    .on('end', async () => {
      fs.unlinkSync(req.file.path);
      const client = await pool.connect();
      try {
        await client.query('BEGIN');
        for (const d of delegates) {
          const qr_code = uuidv4();
          await client.query(
            'INSERT INTO delegates (event_id, name, email, phone, ticket_type, qr_code) VALUES ($1,$2,$3,$4,$5,$6)',
            [event_id, d.name, d.email, d.phone || '', d.ticket_type || 'General', qr_code]
          );
        }
        await client.query('COMMIT');
        res.json({ message: `${delegates.length} delegates imported` });
      } catch {
        await client.query('ROLLBACK');
        res.status(500).json({ message: 'Import failed' });
      } finally {
        client.release();
      }
    });
});

// POST /api/admin/qr/generate
router.post('/qr/generate', authenticate, requireAdmin, async (req, res) => {
  const { event_id } = req.body;
  try {
    const { rows } = await pool.query(
      'SELECT delegate_id, qr_code FROM delegates WHERE event_id = $1', [event_id]
    );
    // In production, generate and store QR images; here we return the codes
    res.json({ message: `${rows.length} QR codes ready`, delegates: rows });
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
});

// POST /api/admin/staff  — create staff account
router.post('/staff', authenticate, requireAdmin, async (req, res) => {
  const { name, email, password, role = 'staff' } = req.body;
  if (!name || !email || !password) return res.status(400).json({ message: 'name, email, password required' });
  try {
    const hashed = await bcrypt.hash(password, 10);
    const { rows } = await pool.query(
      'INSERT INTO users (name, email, password, role) VALUES ($1,$2,$3,$4) RETURNING id, name, email, role',
      [name, email, hashed, role]
    );
    res.status(201).json(rows[0]);
  } catch (e) {
    if (e.code === '23505') return res.status(409).json({ message: 'Email already exists' });
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
