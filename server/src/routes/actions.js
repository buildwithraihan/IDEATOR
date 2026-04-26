const router = require('express').Router();
const pool = require('../db/pool');
const { authenticate } = require('../middleware/auth');

const logActivity = (client, delegate_id, staff_id, type, message) =>
  client.query(
    'INSERT INTO activity_logs (delegate_id, staff_id, type, message) VALUES ($1, $2, $3, $4)',
    [delegate_id, staff_id, type, message]
  );

const getDelegate = async (client, id) => {
  const { rows } = await client.query(`
    SELECT d.delegate_id AS id, d.name, d.email, d.phone, d.ticket_type, d.qr_code,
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
    WHERE d.delegate_id = $1
  `, [id]);
  return rows[0];
};

// POST /api/registration/confirm
router.post('/registration/confirm', authenticate, async (req, res) => {
  const { delegate_id } = req.body;
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const { rows } = await client.query(
      'SELECT registered FROM registrations WHERE delegate_id = $1', [delegate_id]
    );
    if (rows[0]?.registered)
      return res.status(409).json({ message: 'Delegate Already Checked In' });

    await client.query(
      `INSERT INTO registrations (delegate_id, registered, registered_by)
       VALUES ($1, true, $2)
       ON CONFLICT (delegate_id) DO UPDATE SET registered = true, registered_by = $2, timestamp = NOW()`,
      [delegate_id, req.user.id]
    );
    await logActivity(client, delegate_id, req.user.id, 'registration', 'Registered successfully');
    await client.query('COMMIT');
    const delegate = await getDelegate(pool, delegate_id);
    res.json({ message: 'Registration confirmed', delegate });
  } catch {
    await client.query('ROLLBACK');
    res.status(500).json({ message: 'Server error' });
  } finally {
    client.release();
  }
});

// POST /api/entry/scan
router.post('/entry/scan', authenticate, async (req, res) => {
  const { delegate_id } = req.body;
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const { rows } = await client.query(
      'SELECT access_status FROM entries WHERE delegate_id = $1', [delegate_id]
    );
    if (rows[0]?.access_status)
      return res.status(409).json({ message: 'Access Already Granted' });

    await client.query(
      `INSERT INTO entries (delegate_id, access_status, scanned_by)
       VALUES ($1, true, $2)
       ON CONFLICT (delegate_id) DO UPDATE SET access_status = true, scanned_by = $2, timestamp = NOW()`,
      [delegate_id, req.user.id]
    );
    await logActivity(client, delegate_id, req.user.id, 'entry', 'Entry granted');
    await client.query('COMMIT');
    const delegate = await getDelegate(pool, delegate_id);
    res.json({ message: 'Access Granted', delegate });
  } catch {
    await client.query('ROLLBACK');
    res.status(500).json({ message: 'Server error' });
  } finally {
    client.release();
  }
});

// POST /api/kit/distribute
router.post('/kit/distribute', authenticate, async (req, res) => {
  const { delegate_id } = req.body;
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const { rows } = await client.query(
      'SELECT kit_status FROM kits WHERE delegate_id = $1', [delegate_id]
    );
    if (rows[0]?.kit_status)
      return res.status(409).json({ message: 'Kit Already Collected' });

    await client.query(
      `INSERT INTO kits (delegate_id, kit_status, distributed_by)
       VALUES ($1, true, $2)
       ON CONFLICT (delegate_id) DO UPDATE SET kit_status = true, distributed_by = $2, timestamp = NOW()`,
      [delegate_id, req.user.id]
    );
    await logActivity(client, delegate_id, req.user.id, 'kit', 'Kit distributed');
    await client.query('COMMIT');
    const delegate = await getDelegate(pool, delegate_id);
    res.json({ message: 'Kit Distributed', delegate });
  } catch {
    await client.query('ROLLBACK');
    res.status(500).json({ message: 'Server error' });
  } finally {
    client.release();
  }
});

// POST /api/coupon/redeem
router.post('/coupon/redeem', authenticate, async (req, res) => {
  const { delegate_id, type } = req.body; // type: 'lunch' | 'dinner'
  if (!['lunch', 'dinner'].includes(type))
    return res.status(400).json({ message: 'Invalid coupon type' });

  const col = type === 'lunch' ? 'lunch_status' : 'dinner_status';
  const timeCol = type === 'lunch' ? 'lunch_redeemed_at' : 'dinner_redeemed_at';
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const { rows } = await client.query(
      `SELECT ${col} FROM coupons WHERE delegate_id = $1`, [delegate_id]
    );
    if (rows[0]?.[col])
      return res.status(409).json({ message: `${type.charAt(0).toUpperCase() + type.slice(1)} Coupon Already Used` });

    await client.query(
      `INSERT INTO coupons (delegate_id, ${col}, ${timeCol})
       VALUES ($1, true, NOW())
       ON CONFLICT (delegate_id) DO UPDATE SET ${col} = true, ${timeCol} = NOW()`,
      [delegate_id]
    );
    await logActivity(client, delegate_id, req.user.id, type, `${type} coupon redeemed`);
    await client.query('COMMIT');
    const delegate = await getDelegate(pool, delegate_id);
    res.json({ message: `${type.charAt(0).toUpperCase() + type.slice(1)} Coupon Redeemed`, delegate });
  } catch {
    await client.query('ROLLBACK');
    res.status(500).json({ message: 'Server error' });
  } finally {
    client.release();
  }
});

module.exports = router;
