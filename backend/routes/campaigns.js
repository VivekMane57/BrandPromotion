// import express from 'express';
// import Campaign from '../models/Campaign.js';

// const router = express.Router();

// // Get all campaigns
// router.get('/', async (req, res) => {
//   try {
//     const campaigns = await Campaign.find();
//     res.json(campaigns);
//   } catch (err) {
//     res.status(500).json({ error: 'Failed to fetch campaigns' });
//   }
// });

// // Create campaign
// router.post('/', async (req, res) => {
//   try {
//     const campaign = new Campaign(req.body);
//     const saved = await campaign.save();
//     res.status(201).json(saved);
//   } catch (err) {
//     res.status(400).json({ error: 'Failed to create campaign' });
//   }
// });

// // Update campaign
// router.put('/:id', async (req, res) => {
//   try {
//     const updated = await Campaign.findByIdAndUpdate(req.params.id, req.body, { new: true });
//     if (!updated) return res.status(404).json({ error: 'Campaign not found' });
//     res.json(updated);
//   } catch (err) {
//     res.status(400).json({ error: 'Failed to update campaign' });
//   }
// });

// // Delete campaign
// router.delete('/:id', async (req, res) => {
//   try {
//     const deleted = await Campaign.findByIdAndDelete(req.params.id);
//     if (!deleted) return res.status(404).json({ error: 'Campaign not found' });
//     res.json({ message: 'Campaign deleted' });
//   } catch (err) {
//     res.status(400).json({ error: 'Failed to delete campaign' });
//   }
// });

// export default router;

import express from 'express';
import Campaign from '../models/Campaign.js';

const router = express.Router();

// Create a new campaign
router.post('/', async (req, res) => {
  try {
    const campaign = new Campaign(req.body);
    const saved = await campaign.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ error: 'Failed to create campaign' });
  }
});

// Get campaigns by clientId query param
router.get('/', async (req, res) => {
  const { clientId } = req.query;
  try {
    const campaigns = await Campaign.find({ clientId });
    res.json(campaigns);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch campaigns' });
  }
});

export default router;
