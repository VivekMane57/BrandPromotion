// import mongoose from 'mongoose';

// const mongoURI = 'mongodb://localhost:27017/brandpromotion';

// await mongoose.connect(mongoURI);

// const userSchema = new mongoose.Schema({
//   name: String,
//   email: String,
//   role: String,
//   status: String
// });
// const promoterApprovalSchema = new mongoose.Schema({
//   name: String,
//   email: String,
//   status: String
// });
// const promoterRequestSchema = new mongoose.Schema({
//   id: Number,
//   brand: String,
//   campaign: String,
//   status: String
// });
// const earningSchema = new mongoose.Schema({
//   id: Number,
//   brand: String,
//   amount: Number,
//   date: Date
// });
// const promoterProfileSchema = new mongoose.Schema({
//   name: String,
//   email: String,
//   followers: Number,
//   industry: String,
//   bio: String
// });

// const User = mongoose.model('User', userSchema);
// const PromoterApproval = mongoose.model('PromoterApproval', promoterApprovalSchema);
// const PromoterRequest = mongoose.model('PromoterRequest', promoterRequestSchema);
// const Earning = mongoose.model('Earning', earningSchema);
// const PromoterProfile = mongoose.model('PromoterProfile', promoterProfileSchema);

// // Clear collections first
// await User.deleteMany({});
// await PromoterApproval.deleteMany({});
// await PromoterRequest.deleteMany({});
// await Earning.deleteMany({});
// await PromoterProfile.deleteMany({});

// // Insert mock users
// await User.insertMany([
//   { name: 'John Client', email: 'john@example.com', role: 'Client', status: 'Active' },
//   { name: 'Sarah Promoter', email: 'sarah@example.com', role: 'Promoter', status: 'Active' },
//   { name: 'Alex Client', email: 'alex@example.com', role: 'Client', status: 'Blocked' },
// ]);

// // Insert promoter approvals
// await PromoterApproval.insertMany([
//   { name: 'New Promoter 1', email: 'np1@example.com', status: 'pending' },
//   { name: 'New Promoter 2', email: 'np2@example.com', status: 'approved' },
// ]);

// // Insert promoter requests
// await PromoterRequest.insertMany([
//   { id: 1, brand: 'Nike', campaign: 'Summer Launch', status: 'pending' },
//   { id: 2, brand: 'Starbucks', campaign: 'Fall Drinks', status: 'accepted' },
// ]);

// // Insert earnings
// await Earning.insertMany([
//   { id: 1, brand: 'Nike', amount: 5000, date: new Date('2024-07-01') },
//   { id: 2, brand: 'Starbucks', amount: 3000, date: new Date('2024-06-15') },
// ]);

// // Insert promoter profile
// await PromoterProfile.create({
//   name: 'Sarah Promoter',
//   email: 'sarah@example.com',
//   followers: 125000,
//   industry: 'Fashion',
//   bio: 'Experienced fashion influencer',
// });

// console.log('Seed data inserted successfully.');
// process.exit(0);

import mongoose from 'mongoose';
import { MONGO_URI } from './config.js';

import User from './models/User.js';
import Promoter from './models/Promoter.js';
import PromoterApproval from './models/PromoterApproval.js';
import PromoterProfile from './models/PromoterProfile.js';
import PromoterRequest from './models/PromoterRequest.js';
import Campaign from './models/Campaign.js';
import Earning from './models/Earning.js';

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to DB for seeding');

    // Clear existing data
    await Promise.all([
      User.deleteMany({}),
      Promoter.deleteMany({}),
      PromoterApproval.deleteMany({}),
      PromoterProfile.deleteMany({}),
      PromoterRequest.deleteMany({}),
      Campaign.deleteMany({}),
      Earning.deleteMany({}),
    ]);

    // Seed users
    const users = await User.insertMany([
      { name: 'Client User', email: 'client@example.com', role: 'client', status: 'active' },
      { name: 'Promoter User', email: 'promoter@example.com', role: 'promoter', status: 'active' },
      { name: 'Admin User', email: 'admin@example.com', role: 'admin', status: 'active' },
    ]);

    // Seed promoters
    const promoters = await Promoter.insertMany([
      { name: 'Fitness Guru', followers: 15000, fee: 500, industry: 'Fitness', description: 'Fitness influencer' },
      { name: 'Tech Expert', followers: 25000, fee: 1000, industry: 'Technology', description: 'Tech YouTuber' },
    ]);

    // Seed promoter approvals
    await PromoterApproval.insertMany([
      { name: 'New Promoter', email: 'newpromoter@example.com', status: 'pending' },
    ]);

    // Seed promoter profiles
    await PromoterProfile.insertMany([
      { promoterId: promoters[0]._id, name: promoters[0].name, email: 'fitness@example.com', followers: 15000, industry: 'Fitness', bio: 'Bio for fitness guru' },
      { promoterId: promoters[1]._id, name: promoters[1].name, email: 'tech@example.com', followers: 25000, industry: 'Technology', bio: 'Bio for tech expert' },
    ]);

    // Seed promoter requests
    await PromoterRequest.insertMany([
      { promoterId: promoters[0]._id, brand: 'Brand A', campaign: 'Fitness Campaign', status: 'pending' },
      { promoterId: promoters[1]._id, brand: 'Brand B', campaign: 'Tech Campaign', status: 'accepted' },
    ]);

    // Seed campaigns
    await Campaign.insertMany([
      { clientId: users[0]._id, promoterId: promoters[0]._id, name: 'Campaign 1', status: 'Draft', budget: 1000 },
      { clientId: users[0]._id, promoterId: promoters[1]._id, name: 'Campaign 2', status: 'Active', budget: 1500 },
    ]);

    // Seed earnings
    await Earning.insertMany([
      { promoterId: promoters[0]._id, brand: 'Brand A', amount: 500 },
      { promoterId: promoters[1]._id, brand: 'Brand B', amount: 1200 },
    ]);

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seed();
