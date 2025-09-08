// import mongoose from 'mongoose';

// const promoterSchema = new mongoose.Schema({
//   name: { type: String, required: true },
//   email: { type: String, required: true, unique: true },
//   followers: { type: Number, default: 0 },
//   fee: { type: Number, required: true },
//   industry: { type: String },
//   bio: { type: String },
//   status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
//   createdAt: { type: Date, default: Date.now },
//   updatedAt: { type: Date, default: Date.now },
// });

// promoterSchema.pre('save', function(next) {
//   this.updatedAt = Date.now();
//   next();
// });

// const Promoter = mongoose.model('Promoter', promoterSchema);
// export default Promoter;

import mongoose from 'mongoose';

const promoterSchema = new mongoose.Schema({
  name: { type: String, required: true },
  followers: { type: Number, default: 0 },
  fee: { type: Number, default: 0 },
  industry: { type: String, default: 'N/A' },
  description: { type: String, default: '' },
});

const Promoter = mongoose.model('Promoter', promoterSchema);
export default Promoter;
