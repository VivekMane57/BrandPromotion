// const PromoterRequest = require('../models/PromoterRequest');

// // GET /api/promoter/requests
// exports.getRequests = async (req, res) => {
//   try {
//     // If you need to scope to the logged-in promoter:
//     // const requests = await PromoterRequest.find({ promoter: req.user.id });
//     const requests = await PromoterRequest.find();
//     res.status(200).json(requests);
//   } catch (err) {
//     res.status(500).json({ error: 'Failed to fetch requests' });
//   }
// };

// // PUT /api/promoter/requests/:id
// exports.updateRequestStatus = async (req, res) => {
//   try {
//     const { status } = req.body; // expected 'accepted' or 'rejected'
//     const updated = await PromoterRequest.findByIdAndUpdate(
//       req.params.id,
//       { status },
//       { new: true }
//     );
//     res.status(200).json(updated);
//   } catch (err) {
//     res.status(500).json({ error: 'Failed to update request status' });
//   }
// };


// backend/controllers/promoterRequestController.js
// backend/controllers/promoterRequestController.js
// backend/controllers/promoterRequestController.js
import PromoterRequest from '../models/PromoterRequest.js';

// GET /api/promoter/requests
export const getRequests = async (req, res) => {
  // optional: filter by specific promoter?
  const { promoterId } = req.query;
  const filter = promoterId ? { promoterId } : {};
  const reqs = await PromoterRequest.find(filter)
    .populate('clientId','name email')
    .populate('promoterId','name');
  res.json(reqs);
};

// POST /api/promoter/requests
export const createRequest = async (req, res) => {
  const { clientId, promoterId, campaign } = req.body;
  const newReq = new PromoterRequest({ clientId, promoterId, campaign });
  await newReq.save();
  res.status(201).json(newReq);
};

// PUT /api/promoter/requests/:id/status
export const updateRequestStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  const updated = await PromoterRequest.findByIdAndUpdate(id,
    { status }, { new: true });
  res.json(updated);
};
