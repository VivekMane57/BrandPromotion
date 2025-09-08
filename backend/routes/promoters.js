import express from 'express';
import Promoter from '../models/Promoter.js';

const router = express.Router();

// Get all promoters
router.get('/', async (req, res) => {
  try {
    const promoters = await Promoter.find();
    res.json(promoters);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch promoters' });
  }
});

// Add new promoter
router.post('/', async (req, res) => {
  try {
    const promoter = new Promoter(req.body);
    const saved = await promoter.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ error: 'Failed to add promoter' });
  }
});

export default router;
