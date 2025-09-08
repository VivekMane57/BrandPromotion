// import express from 'express';
// import cors from 'cors';
// import mongoose from 'mongoose';

// const app = express();
// app.use(cors());
// app.use(express.json());

// // Connect to MongoDB (make sure your MongoDB server is running locally)
// const mongoURI = 'mongodb://localhost:27017/brandpromotion';
// mongoose.connect(mongoURI)
//   .then(() => console.log('MongoDB connected'))
//   .catch(err => console.error('MongoDB connection error:', err));

// // Define Schemas and Models

// // Promoter Schema
// const promoterSchema = new mongoose.Schema({
//   name: { type: String, required: true },
//   followers: { type: Number, required: true },
//   fee: { type: Number, required: true }
// });
// const Promoter = mongoose.model('Promoter', promoterSchema);

// // User Schema for Admin panel
// const userSchema = new mongoose.Schema({
//   name: String,
//   email: String,
//   role: String,
//   status: String
// });
// const User = mongoose.model('User', userSchema);

// // Promoter Approval Schema for Admin panel
// const promoterApprovalSchema = new mongoose.Schema({
//   name: String,
//   email: String,
//   status: String
// });
// const PromoterApproval = mongoose.model('PromoterApproval', promoterApprovalSchema);

// // Promoter Requests Schema
// const promoterRequestSchema = new mongoose.Schema({
//   id: Number,
//   brand: String,
//   campaign: String,
//   status: String
// });
// const PromoterRequest = mongoose.model('PromoterRequest', promoterRequestSchema);

// // Promoter Earnings Schema
// const earningSchema = new mongoose.Schema({
//   id: Number,
//   brand: String,
//   amount: Number,
//   date: Date
// });
// const Earning = mongoose.model('Earning', earningSchema);

// // Promoter Profile Schema
// const promoterProfileSchema = new mongoose.Schema({
//   name: String,
//   email: String,
//   followers: Number,
//   industry: String,
//   bio: String
// });
// const PromoterProfile = mongoose.model('PromoterProfile', promoterProfileSchema);

// // Routes

// // Promoters API
// app.get('/api/promoters', async (req, res) => {
//   try {
//     const promoters = await Promoter.find();
//     res.json(promoters);
//   } catch (error) {
//     console.error('Error fetching promoters:', error);
//     res.status(500).json({ error: 'Failed to fetch promoters' });
//   }
// });

// app.post('/api/promoters', async (req, res) => {
//   try {
//     const newPromoter = new Promoter(req.body);
//     const savedPromoter = await newPromoter.save();
//     res.status(201).json(savedPromoter);
//   } catch (error) {
//     console.error('Error adding promoter:', error);
//     res.status(400).json({ error: 'Failed to add promoter' });
//   }
// });

// // Admin Users API
// app.get('/api/admin/users', async (req, res) => {
//   try {
//     const users = await User.find();
//     res.json(users);
//   } catch (error) {
//     res.status(500).json({ error: 'Failed to fetch users' });
//   }
// });

// // Admin Promoter Approvals API
// app.get('/api/admin/promoter-approvals', async (req, res) => {
//   try {
//     const approvals = await PromoterApproval.find();
//     res.json(approvals);
//   } catch (error) {
//     res.status(500).json({ error: 'Failed to fetch promoter approvals' });
//   }
// });

// // Promoter Requests API
// app.get('/api/promoter/requests', async (req, res) => {
//   try {
//     const requests = await PromoterRequest.find();
//     res.json(requests);
//   } catch (error) {
//     res.status(500).json({ error: 'Failed to fetch requests' });
//   }
// });

// // Promoter Earnings API
// app.get('/api/promoter/earnings', async (req, res) => {
//   try {
//     const earnings = await Earning.find();
//     res.json(earnings);
//   } catch (error) {
//     res.status(500).json({ error: 'Failed to fetch earnings' });
//   }
// });

// // Promoter Profile API
// app.get('/api/promoter/profile', async (req, res) => {
//   try {
//     const profile = await PromoterProfile.findOne();
//     res.json(profile);
//   } catch (error) {
//     res.status(500).json({ error: 'Failed to fetch profile' });
//   }
// });
// // Approve promoter
// app.put('/api/admin/promoter-approvals/:id/approve', async (req, res) => {
//   try {
//     const id = req.params.id;
//     const updated = await PromoterApproval.findByIdAndUpdate(id, { status: 'approved' }, { new: true });
//     if (!updated) return res.status(404).json({ error: 'Promoter not found' });
//     res.json(updated);
//   } catch (err) {
//     res.status(500).json({ error: 'Failed to approve promoter' });
//   }
// });

// // Reject promoter
// app.put('/api/admin/promoter-approvals/:id/reject', async (req, res) => {
//   try {
//     const id = req.params.id;
//     const updated = await PromoterApproval.findByIdAndUpdate(id, { status: 'rejected' }, { new: true });
//     if (!updated) return res.status(404).json({ error: 'Promoter not found' });
//     res.json(updated);
//   } catch (err) {
//     res.status(500).json({ error: 'Failed to reject promoter' });
//   }
// });

// // Delete user
// app.delete('/api/admin/users/:id', async (req, res) => {
//   try {
//     const id = req.params.id;
//     const deleted = await User.findByIdAndDelete(id);
//     if (!deleted) return res.status(404).json({ error: 'User not found' });
//     res.json({ message: 'User deleted' });
//   } catch (err) {
//     res.status(500).json({ error: 'Failed to delete user' });
//   }
// });

// // Start server
// const PORT = 5000;
// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));


// import express from 'express';
// import cors from 'cors';
// import mongoose from 'mongoose';

// const app = express();
// app.use(cors());
// app.use(express.json());

// // Connect to MongoDB (ensure MongoDB is running locally)
// const mongoURI = 'mongodb://localhost:27017/brandpromotion';
// mongoose.connect(mongoURI)
//   .then(() => console.log('MongoDB connected'))
//   .catch(err => console.error('MongoDB connection error:', err));

// // Define Schemas and Models

// // Promoter Schema
// const promoterSchema = new mongoose.Schema({
//   name: { type: String, required: true },
//   followers: { type: Number, default: 0 },
//   fee: { type: Number, default: 0 },
//   industry: { type: String, default: 'N/A' },
//   description: { type: String, default: '' },
// });
// const Promoter = mongoose.model('Promoter', promoterSchema);

// // User Schema
// const userSchema = new mongoose.Schema({
//   name: String,
//   email: String,
//   role: String,
//   status: String,
// });
// const User = mongoose.model('User', userSchema);

// // Promoter Approval Schema
// const promoterApprovalSchema = new mongoose.Schema({
//   name: String,
//   email: String,
//   status: { type: String, default: 'pending' },
// });
// const PromoterApproval = mongoose.model('PromoterApproval', promoterApprovalSchema);

// // Promoter Request Schema
// const promoterRequestSchema = new mongoose.Schema({
//   promoterId: { type: mongoose.Schema.Types.ObjectId, ref: 'Promoter' },
//   brand: String,
//   campaign: String,
//   status: { type: String, default: 'pending' },
// });
// const PromoterRequest = mongoose.model('PromoterRequest', promoterRequestSchema);

// // Earnings Schema
// const earningSchema = new mongoose.Schema({
//   promoterId: { type: mongoose.Schema.Types.ObjectId, ref: 'Promoter' },
//   brand: String,
//   amount: Number,
//   date: { type: Date, default: Date.now },
// });
// const Earning = mongoose.model('Earning', earningSchema);

// // Campaign Schema
// const campaignSchema = new mongoose.Schema({
//   clientId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
//   promoterId: { type: mongoose.Schema.Types.ObjectId, ref: 'Promoter' },
//   name: String,
//   status: { type: String, default: 'Draft' },
//   budget: Number,
//   createdAt: { type: Date, default: Date.now },
// });
// const Campaign = mongoose.model('Campaign', campaignSchema);

// // Promoter Profile Schema
// const promoterProfileSchema = new mongoose.Schema({
//   promoterId: { type: mongoose.Schema.Types.ObjectId, ref: 'Promoter' },
//   name: String,
//   email: String,
//   followers: Number,
//   industry: String,
//   bio: String,
// });
// const PromoterProfile = mongoose.model('PromoterProfile', promoterProfileSchema);

// // Routes

// // --- Promoter APIs ---
// app.get('/api/promoters', async (req, res) => {
//   try {
//     const promoters = await Promoter.find();
//     res.json(promoters);
//   } catch (error) {
//     res.status(500).json({ error: 'Failed to fetch promoters' });
//   }
// });

// app.post('/api/promoters', async (req, res) => {
//   try {
//     const promoter = new Promoter(req.body);
//     const saved = await promoter.save();
//     res.status(201).json(saved);
//   } catch (error) {
//     res.status(400).json({ error: 'Failed to add promoter' });
//   }
// });

// // --- User APIs ---
// app.get('/api/admin/users', async (req, res) => {
//   try {
//     const users = await User.find();
//     res.json(users);
//   } catch (error) {
//     res.status(500).json({ error: 'Failed to fetch users' });
//   }
// });

// // --- Promoter Approval APIs ---
// app.get('/api/admin/promoter-approvals', async (req, res) => {
//   try {
//     const approvals = await PromoterApproval.find();
//     res.json(approvals);
//   } catch (error) {
//     res.status(500).json({ error: 'Failed to fetch promoter approvals' });
//   }
// });

// app.put('/api/admin/promoter-approvals/:id/approve', async (req, res) => {
//   try {
//     const updated = await PromoterApproval.findByIdAndUpdate(req.params.id, { status: 'approved' }, { new: true });
//     if (!updated) return res.status(404).json({ error: 'Promoter approval not found' });
//     res.json(updated);
//   } catch (error) {
//     res.status(500).json({ error: 'Failed to approve promoter' });
//   }
// });

// app.put('/api/admin/promoter-approvals/:id/reject', async (req, res) => {
//   try {
//     const updated = await PromoterApproval.findByIdAndUpdate(req.params.id, { status: 'rejected' }, { new: true });
//     if (!updated) return res.status(404).json({ error: 'Promoter approval not found' });
//     res.json(updated);
//   } catch (error) {
//     res.status(500).json({ error: 'Failed to reject promoter' });
//   }
// });

// // --- Promoter Request APIs ---
// app.get('/api/promoter/requests', async (req, res) => {
//   try {
//     const requests = await PromoterRequest.find().populate('promoterId');
//     res.json(requests);
//   } catch (error) {
//     res.status(500).json({ error: 'Failed to fetch requests' });
//   }
// });

// app.put('/api/promoter/requests/:id/status', async (req, res) => {
//   try {
//     const { status } = req.body;
//     const updated = await PromoterRequest.findByIdAndUpdate(req.params.id, { status }, { new: true });
//     if (!updated) return res.status(404).json({ error: 'Request not found' });
//     res.json(updated);
//   } catch (error) {
//     res.status(500).json({ error: 'Failed to update request status' });
//   }
// });

// // --- Earnings APIs ---
// app.get('/api/promoter/earnings', async (req, res) => {
//   try {
//     const earnings = await Earning.find();
//     res.json(earnings);
//   } catch (error) {
//     res.status(500).json({ error: 'Failed to fetch earnings' });
//   }
// });

// // --- Promoter Profile API ---
// app.get('/api/promoter/profile', async (req, res) => {
//   try {
//     const profile = await PromoterProfile.findOne();
//     res.json(profile);
//   } catch (error) {
//     res.status(500).json({ error: 'Failed to fetch profile' });
//   }
// });

// // ---- Campaign APIs ----
// app.post('/api/campaigns', async (req, res) => {
//   try {
//     const campaign = new Campaign(req.body);
//     const saved = await campaign.save();
//     res.status(201).json(saved);
//   } catch (error) {
//     res.status(400).json({ error: 'Failed to create campaign' });
//   }
// });

// app.get('/api/campaigns', async (req, res) => {
//   const { clientId } = req.query;
//   try {
//     const campaigns = await Campaign.find({ clientId });
//     res.json(campaigns);
//   } catch (error) {
//     res.status(500).json({ error: 'Failed to fetch campaigns' });
//   }
// });

// // --- Delete user API ---
// app.delete('/api/admin/users/:id', async (req, res) => {
//   try {
//     const deleted = await User.findByIdAndDelete(req.params.id);
//     if (!deleted) return res.status(404).json({ error: 'User not found' });
//     res.json({ message: 'User deleted' });
//   } catch (error) {
//     res.status(500).json({ error: 'Failed to delete user' });
//   }
// });

// // --- Simple mock login (for demo only) ---
// app.post('/api/auth/login', (req, res) => {
//   const { email, role } = req.body;
//   // In real, validate user credentials here.
//   if (!email || !role) {
//     return res.status(400).json({ error: 'Email and role required' });
//   }
//   res.json({ user: { email, role, id: 'dummy-user-id' } });
// });

// // Start server
// const PORT = 5000;
// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));




// import express from 'express';
// import mongoose from 'mongoose';
// import cors from 'cors';

// const app = express();

// // Middleware
// app.use(cors());
// app.use(express.json());

// // MongoDB connection URI
// const mongoURI = 'mongodb://localhost:27017/brandpromotion';

// // Connect to MongoDB
// mongoose.connect(mongoURI)
//   .then(() => console.log('MongoDB connected'))
//   .catch(err => console.error('MongoDB connection error:', err));

// // Define Schemas and Models

// // Promoter Schema
// const promoterSchema = new mongoose.Schema({
//   name: { type: String, required: true },
//   followers: { type: Number, default: 0 },
//   fee: { type: Number, default: 0 },
//   industry: { type: String, default: 'N/A' },
//   description: { type: String, default: '' },
// });
// const Promoter = mongoose.model('Promoter', promoterSchema);

// // User Schema
// const userSchema = new mongoose.Schema({
//   name: String,
//   email: String,
//   role: String,
//   status: String,
// });
// const User = mongoose.model('User', userSchema);

// // Promoter Approval Schema
// const promoterApprovalSchema = new mongoose.Schema({
//   name: String,
//   email: String,
//   status: { type: String, default: 'pending' },
// });
// const PromoterApproval = mongoose.model('PromoterApproval', promoterApprovalSchema);

// // Promoter Request Schema
// const promoterRequestSchema = new mongoose.Schema({
//   promoterId: { type: mongoose.Schema.Types.ObjectId, ref: 'Promoter' },
//   brand: String,
//   campaign: String,
//   status: { type: String, default: 'pending' },
// });
// const PromoterRequest = mongoose.model('PromoterRequest', promoterRequestSchema);

// // Earnings Schema
// const earningSchema = new mongoose.Schema({
//   promoterId: { type: mongoose.Schema.Types.ObjectId, ref: 'Promoter' },
//   brand: String,
//   amount: Number,
//   date: { type: Date, default: Date.now },
// });
// const Earning = mongoose.model('Earning', earningSchema);

// // Campaign Schema
// const campaignSchema = new mongoose.Schema({
//   clientId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
//   promoterId: { type: mongoose.Schema.Types.ObjectId, ref: 'Promoter' },
//   name: String,
//   status: { type: String, default: 'Draft' },
//   budget: Number,
//   createdAt: { type: Date, default: Date.now },
// });
// const Campaign = mongoose.model('Campaign', campaignSchema);

// // Promoter Profile Schema
// const promoterProfileSchema = new mongoose.Schema({
//   promoterId: { type: mongoose.Schema.Types.ObjectId, ref: 'Promoter' },
//   name: String,
//   email: String,
//   followers: Number,
//   industry: String,
//   bio: String,
// });
// const PromoterProfile = mongoose.model('PromoterProfile', promoterProfileSchema);

// // API Routes

// // Promoters - Get all
// app.get('/api/promoters', async (req, res) => {
//   try {
//     const promoters = await Promoter.find();
//     res.json(promoters);
//   } catch (error) {
//     res.status(500).json({ error: 'Failed to fetch promoters' });
//   }
// });

// // Promoters - Add new
// app.post('/api/promoters', async (req, res) => {
//   try {
//     const promoter = new Promoter(req.body);
//     const saved = await promoter.save();
//     res.status(201).json(saved);
//   } catch (error) {
//     res.status(400).json({ error: 'Failed to add promoter' });
//   }
// });

// // Admin Users - Get all users
// app.get('/api/admin/users', async (req, res) => {
//   try {
//     const users = await User.find();
//     res.json(users);
//   } catch (error) {
//     res.status(500).json({ error: 'Failed to fetch users' });
//   }
// });

// // Promoter Approvals - Get all
// app.get('/api/admin/promoter-approvals', async (req, res) => {
//   try {
//     const approvals = await PromoterApproval.find();
//     res.json(approvals);
//   } catch (error) {
//     res.status(500).json({ error: 'Failed to fetch promoter approvals' });
//   }
// });

// // Approve promoter
// app.put('/api/admin/promoter-approvals/:id/approve', async (req, res) => {
//   try {
//     const updated = await PromoterApproval.findByIdAndUpdate(
//       req.params.id,
//       { status: 'approved' },
//       { new: true }
//     );
//     if (!updated) return res.status(404).json({ error: 'Promoter approval not found' });
//     res.json(updated);
//   } catch (error) {
//     res.status(500).json({ error: 'Failed to approve promoter' });
//   }
// });

// // Reject promoter
// app.put('/api/admin/promoter-approvals/:id/reject', async (req, res) => {
//   try {
//     const updated = await PromoterApproval.findByIdAndUpdate(
//       req.params.id,
//       { status: 'rejected' },
//       { new: true }
//     );
//     if (!updated) return res.status(404).json({ error: 'Promoter approval not found' });
//     res.json(updated);
//   } catch (error) {
//     res.status(500).json({ error: 'Failed to reject promoter' });
//   }
// });

// // Promoter Requests - Get all with promoter info
// app.get('/api/promoter/requests', async (req, res) => {
//   try {
//     const requests = await PromoterRequest.find().populate('promoterId');
//     res.json(requests);
//   } catch (error) {
//     res.status(500).json({ error: 'Failed to fetch requests' });
//   }
// });

// // Update request status
// app.put('/api/promoter/requests/:id/status', async (req, res) => {
//   try {
//     const { status } = req.body;
//     const updated = await PromoterRequest.findByIdAndUpdate(
//       req.params.id,
//       { status },
//       { new: true }
//     );
//     if (!updated) return res.status(404).json({ error: 'Request not found' });
//     res.json(updated);
//   } catch (error) {
//     res.status(500).json({ error: 'Failed to update request status' });
//   }
// });

// // Earnings - Get all
// app.get('/api/promoter/earnings', async (req, res) => {
//   try {
//     const earnings = await Earning.find();
//     res.json(earnings);
//   } catch (error) {
//     res.status(500).json({ error: 'Failed to fetch earnings' });
//   }
// });

// // Promoter Profile - Get one
// app.get('/api/promoter/profile', async (req, res) => {
//   try {
//     const profile = await PromoterProfile.findOne();
//     res.json(profile);
//   } catch (error) {
//     res.status(500).json({ error: 'Failed to fetch profile' });
//   }
// });

// // Campaigns - Create new campaign
// app.post('/api/campaigns', async (req, res) => {
//   try {
//     const campaign = new Campaign(req.body);
//     const saved = await campaign.save();
//     res.status(201).json(saved);
//   } catch (error) {
//     res.status(400).json({ error: 'Failed to create campaign' });
//   }
// });

// // Campaigns - Get by clientId query param
// app.get('/api/campaigns', async (req, res) => {
//   const { clientId } = req.query;
//   try {
//     const campaigns = await Campaign.find({ clientId });
//     res.json(campaigns);
//   } catch (error) {
//     res.status(500).json({ error: 'Failed to fetch campaigns' });
//   }
// });

// // Delete user
// app.delete('/api/admin/users/:id', async (req, res) => {
//   try {
//     const deleted = await User.findByIdAndDelete(req.params.id);
//     if (!deleted) return res.status(404).json({ error: 'User not found' });
//     res.json({ message: 'User deleted' });
//   } catch (error) {
//     res.status(500).json({ error: 'Failed to delete user' });
//   }
// });

// // Simple mock login API for demo (replace with real auth in production)
// app.post('/api/auth/login', (req, res) => {
//   const { email, role } = req.body;
//   if (!email || !role) {
//     return res.status(400).json({ error: 'Email and role are required' });
//   }
//   // Here you should validate credentials with DB
//   res.json({ user: { email, role, id: 'dummy-user-id' } });
// });

// // Server start
// const PORT = 5000;
// app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`);
// });

import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection URI from .env or fallback
const mongoURI = process.env.MONGO_URI || 'mongodb://localhost:27017/brandpromotion';

// Connect to MongoDB
mongoose.connect(mongoURI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });

// Define Schemas and Models

const promoterSchema = new mongoose.Schema({
  name: { type: String, required: true },
  followers: { type: Number, default: 0 },
  fee: { type: Number, default: 0 },
  industry: { type: String, default: 'N/A' },
  description: { type: String, default: '' },
});
const Promoter = mongoose.model('Promoter', promoterSchema);

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  role: String,
  status: String,
});
const User = mongoose.model('User', userSchema);

const promoterApprovalSchema = new mongoose.Schema({
  name: String,
  email: String,
  status: { type: String, default: 'pending' },
});
const PromoterApproval = mongoose.model('PromoterApproval', promoterApprovalSchema);

const promoterRequestSchema = new mongoose.Schema({
  promoterId: { type: mongoose.Schema.Types.ObjectId, ref: 'Promoter' },
  brand: String,
  campaign: String,
  status: { type: String, default: 'pending' },
});
const PromoterRequest = mongoose.model('PromoterRequest', promoterRequestSchema);

const earningSchema = new mongoose.Schema({
  promoterId: { type: mongoose.Schema.Types.ObjectId, ref: 'Promoter' },
  brand: String,
  amount: Number,
  date: { type: Date, default: Date.now },
});
const Earning = mongoose.model('Earning', earningSchema);

const campaignSchema = new mongoose.Schema({
  clientId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  promoterId: { type: mongoose.Schema.Types.ObjectId, ref: 'Promoter' },
  name: String,
  status: { type: String, default: 'Draft' },
  budget: Number,
  createdAt: { type: Date, default: Date.now },
});
const Campaign = mongoose.model('Campaign', campaignSchema);

const promoterProfileSchema = new mongoose.Schema({
  promoterId: { type: mongoose.Schema.Types.ObjectId, ref: 'Promoter' },
  name: String,
  email: String,
  followers: Number,
  industry: String,
  bio: String,
});
const PromoterProfile = mongoose.model('PromoterProfile', promoterProfileSchema);

// API Routes

// Promoters - Get all
app.get('/api/promoters', async (req, res) => {
  try {
    const promoters = await Promoter.find();
    res.json(promoters);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch promoters' });
  }
});

// Promoters - Add new
app.post('/api/promoters', async (req, res) => {
  try {
    const promoter = new Promoter(req.body);
    const saved = await promoter.save();
    res.status(201).json(saved);
  } catch (error) {
    res.status(400).json({ error: 'Failed to add promoter' });
  }
});

// Admin Users - Get all users
app.get('/api/admin/users', async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch users' });
  }
});

// Promoter Approvals - Get all
app.get('/api/admin/promoter-approvals', async (req, res) => {
  try {
    const approvals = await PromoterApproval.find();
    res.json(approvals);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch promoter approvals' });
  }
});

// Approve promoter
app.put('/api/admin/promoter-approvals/:id/approve', async (req, res) => {
  try {
    const updated = await PromoterApproval.findByIdAndUpdate(
      req.params.id,
      { status: 'approved' },
      { new: true }
    );
    if (!updated) return res.status(404).json({ error: 'Promoter approval not found' });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: 'Failed to approve promoter' });
  }
});

// Reject promoter
app.put('/api/admin/promoter-approvals/:id/reject', async (req, res) => {
  try {
    const updated = await PromoterApproval.findByIdAndUpdate(
      req.params.id,
      { status: 'rejected' },
      { new: true }
    );
    if (!updated) return res.status(404).json({ error: 'Promoter approval not found' });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: 'Failed to reject promoter' });
  }
});

// Promoter Requests - Get all with promoter info
app.get('/api/promoter/requests', async (req, res) => {
  try {
    const requests = await PromoterRequest.find().populate('promoterId');
    res.json(requests);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch requests' });
  }
});

// Update request status
app.put('/api/promoter/requests/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    const updated = await PromoterRequest.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    if (!updated) return res.status(404).json({ error: 'Request not found' });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update request status' });
  }
});

// Earnings - Get all
app.get('/api/promoter/earnings', async (req, res) => {
  try {
    const earnings = await Earning.find();
    res.json(earnings);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch earnings' });
  }
});

// Promoter Profile - Get one
app.get('/api/promoter/profile', async (req, res) => {
  try {
    const profile = await PromoterProfile.findOne();
    res.json(profile);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch profile' });
  }
});

// Campaigns - Create new campaign
app.post('/api/campaigns', async (req, res) => {
  try {
    const campaign = new Campaign(req.body);
    const saved = await campaign.save();
    res.status(201).json(saved);
  } catch (error) {
    res.status(400).json({ error: 'Failed to create campaign' });
  }
});

// Campaigns - Get by clientId query param
app.get('/api/campaigns', async (req, res) => {
  const { clientId } = req.query;
  try {
    const campaigns = await Campaign.find({ clientId });
    res.json(campaigns);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch campaigns' });
  }
});

// Delete user
app.delete('/api/admin/users/:id', async (req, res) => {
  try {
    const deleted = await User.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'User not found' });
    res.json({ message: 'User deleted' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete user' });
  }
});

// Simple mock login API for demo (replace with real auth in production)
app.post('/api/auth/login', (req, res) => {
  const { email, role } = req.body;
  if (!email || !role) {
    return res.status(400).json({ error: 'Email and role are required' });
  }
  // Here you should validate credentials with DB
  res.json({ user: { email, role, id: 'dummy-user-id' } });
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Catch all for unknown routes
app.use((req, res) => {
  res.status(404).json({ error: 'API route not found' });
});

// Global error handler (optional)
app.use((err, req, res, next) => {
  console.error('Global error:', err);
  res.status(500).json({ error: 'Server error' });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
