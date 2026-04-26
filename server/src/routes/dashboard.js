const router = require('express').Router();
const pool = require('../db/pool');
const { authenticate } = require('../middleware/auth');

// GET /api/dashboard/stats
router.get('/stats', authenticate, async (req, res) => {
  try {
    const [total, registered, entries, kits, coupons] = await Promise.all([
      pool.query('SELECT COUNT(*) FROM delegates'),
      pool.query('SELECT COUNT(*) FROM registrations WHERE registered = true'),
      pool.query('SELECT COUNT(*) FROM entries WHERE access_status = true'),
      pool.query('SELECT COUNT(*) FROM kits WHERE kit_status = true'),
      pool.query('SELECT COUNT(*) FROM coupons WHERE lunch_status = true OR dinner_status = true'),
    ]);

    res.json({
      total_delegates: parseInt(total.rows[0].count),
      registered: parseInt(registered.rows[0].count),
      entry_scans: parseInt(entries.rows[0].count),
      kits_distributed: parseInt(kits.rows[0].count),
      coupons_redeemed: parseInt(coupons.rows[0].count),
    });
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
