// import express from 'express';
// import PromoterRequest from '../models/PromoterRequest.js';

// const router = express.Router();

// // Get all requests with promoter info
// router.get('/', async (req, res) => {
//   try {
//     const requests = await PromoterRequest.find().populate('promoter');
//     res.json(requests);
//   } catch (err) {
//     res.status(500).json({ error: 'Failed to fetch requests' });
//   }
// });

// // Update request status (accept/reject)
// router.put('/:id/status', async (req, res) => {
//   try {
//     const { status } = req.body;
//     const updated = await PromoterRequest.findByIdAndUpdate(req.params.id, { status }, { new: true });
//     if (!updated) return res.status(404).json({ error: 'Request not found' });
//     res.json(updated);
//   } catch (err) {
//     res.status(500).json({ error: 'Failed to update request status' });
//   }
// });

// export default router;

// backend/routes/promoterRequests.js
// 

// backend/routes/promoterRequests.js
// backend/routes/promoterRequests.js
// backend/routes/promoterRequests.js
// backend/routes/promoterRequests.js
import express from 'express';
import PromoterRequest from '../models/PromoterRequest.js';

const router = express.Router();

// GET /api/promoter/requests
// Fetch all requests (PromoterPanel will hit this)
router.get('/', async (req, res) => {
  try {
    const requests = await PromoterRequest.find()
      .populate('promoterId', 'name')
      .populate('clientId',   'name');
    res.json(requests);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch requests' });
  }
});

// POST /api/promoter/requests
// Create a new request (ClientPanel “Hire” button will call this)
router.post('/', async (req, res) => {
  const { promoterId, clientId, brand, campaign } = req.body;
  try {
    const request = new PromoterRequest({ promoterId, clientId, brand, campaign });
    await request.save();
    res.status(201).json(request);
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: 'Failed to create request' });
  }
});

// PUT /api/promoter/requests/:id
// Update an existing request’s status
router.put('/:id', async (req, res) => {
  const { status } = req.body;
  try {
    const updated = await PromoterRequest.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    if (!updated) {
      return res.status(404).json({ error: 'Request not found' });
    }
    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update request' });
  }
});

export default router;
