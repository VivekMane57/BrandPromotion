import express from 'express';
import Earning from '../models/Earning.js';

const router = express.Router();

// Get all earnings
router.get('/', async (req, res) => {
  try {
    const earnings = await Earning.find();
    res.json(earnings);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch earnings' });
  }
});

export default router;
