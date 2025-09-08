import express from 'express';
import PromoterProfile from '../models/PromoterProfile.js';

const router = express.Router();

// Get all promoter profiles
router.get('/', async (req, res) => {
  try {
    const profiles = await PromoterProfile.find();
    res.json(profiles);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch promoter profiles' });
  }
});

// Get promoter profile by ID
router.get('/:id', async (req, res) => {
  try {
    const profile = await PromoterProfile.findById(req.params.id);
    if (!profile) return res.status(404).json({ error: 'Profile not found' });
    res.json(profile);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch promoter profile' });
  }
});

// Create new promoter profile
router.post('/', async (req, res) => {
  try {
    const profile = new PromoterProfile(req.body);
    const saved = await profile.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ error: 'Failed to create promoter profile' });
  }
});

// Update promoter profile by ID
router.put('/:id', async (req, res) => {
  try {
    const updated = await PromoterProfile.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ error: 'Profile not found' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: 'Failed to update promoter profile' });
  }
});

// Delete promoter profile by ID
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await PromoterProfile.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Profile not found' });
    res.json({ message: 'Profile deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete promoter profile' });
  }
});

export default router;
