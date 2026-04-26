const router = require('express').Router();
const pool = require('../db/pool');
const { authenticate } = require('../middleware/auth');

// Helper to build full delegate view
const delegateView = `
  SELECT
    d.delegate_id AS id, d.name, d.email, d.phone, d.ticket_type, d.qr_code,
    COALESCE(r.registered, false) AS registration_status,
    COALESCE(e.access_status, false) AS entry_status,
    COALESCE(k.kit_status, false) AS kit_received,
    COALESCE(c.lunch_status, false) AS lunch_used,
    COALESCE(c.dinner_status, false) AS dinner_used
  FROM delegates d
  LEFT JOIN registrations r ON r.delegate_id = d.delegate_id
  LEFT JOIN entries e ON e.delegate_id = d.delegate_id
  LEFT JOIN kits k ON k.delegate_id = d.delegate_id
  LEFT JOIN coupons c ON c.delegate_id = d.delegate_id
`;

// GET /api/delegates?search=
router.get('/', authenticate, async (req, res) => {
  const { search } = req.query;
  try {
    let query = delegateView;
    const params = [];
    if (search) {
      query += ` WHERE d.name ILIKE $1 OR d.email ILIKE $1 OR d.phone ILIKE $1`;
      params.push(`%${search}%`);
    }
    query += ' ORDER BY d.name';
    const { rows } = await pool.query(query, params);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/delegates/qr/:qr_code
router.get('/qr/:qr_code', authenticate, async (req, res) => {
  try {
    const { rows } = await pool.query(
      delegateView + ' WHERE d.qr_code = $1',
      [req.params.qr_code]
    );
    if (!rows[0]) return res.status(404).json({ message: 'Delegate not found' });
    res.json(rows[0]);
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/delegates/:id
router.get('/:id', authenticate, async (req, res) => {
  try {
    const { rows } = await pool.query(
      delegateView + ' WHERE d.delegate_id = $1',
      [req.params.id]
    );
    if (!rows[0]) return res.status(404).json({ message: 'Delegate not found' });
    res.json(rows[0]);
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
