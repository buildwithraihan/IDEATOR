const router = require('express').Router();
const pool = require('../db/pool');
const { authenticate } = require('../middleware/auth');

// GET /api/logs
router.get('/', authenticate, async (req, res) => {
  const { date, staff, type } = req.query;
  const params = [];
  const conditions = [];

  if (date) { params.push(date); conditions.push(`DATE(l.timestamp) = $${params.length}`); }
  if (staff) { params.push(`%${staff}%`); conditions.push(`u.name ILIKE $${params.length}`); }
  if (type) { params.push(type); conditions.push(`l.type = $${params.length}`); }

  const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';

  try {
    const { rows } = await pool.query(`
      SELECT l.id, l.type, l.message, l.timestamp,
        d.name AS delegate_name,
        u.name AS staff
      FROM activity_logs l
      LEFT JOIN delegates d ON d.delegate_id = l.delegate_id
      LEFT JOIN users u ON u.id = l.staff_id
      ${where}
      ORDER BY l.timestamp DESC
      LIMIT 100
    `, params);
    res.json(rows);
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
