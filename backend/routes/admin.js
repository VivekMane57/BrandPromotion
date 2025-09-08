import express from 'express';
import User from '../models/User.js';
import PromoterApproval from '../models/PromoterApproval.js';

const router = express.Router();

// Get all users
router.get('/users', async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch users' });
  }
});

// Get promoter approvals
router.get('/promoter-approvals', async (req, res) => {
  try {
    const approvals = await PromoterApproval.find();
    res.json(approvals);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch promoter approvals' });
  }
});

// Approve promoter
router.put('/promoter-approvals/:id/approve', async (req, res) => {
  try {
    const updated = await PromoterApproval.findByIdAndUpdate(req.params.id, { status: 'approved' }, { new: true });
    if (!updated) return res.status(404).json({ error: 'Promoter approval not found' });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: 'Failed to approve promoter' });
  }
});

// Reject promoter
router.put('/promoter-approvals/:id/reject', async (req, res) => {
  try {
    const updated = await PromoterApproval.findByIdAndUpdate(req.params.id, { status: 'rejected' }, { new: true });
    if (!updated) return res.status(404).json({ error: 'Promoter approval not found' });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: 'Failed to reject promoter' });
  }
});

// Delete user
router.delete('/users/:id', async (req, res) => {
  try {
    const deleted = await User.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'User not found' });
    res.json({ message: 'User deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete user' });
  }
});

export default router;
