// // backend/models/promoterRequest.js

// import mongoose from 'mongoose';

// const promoterRequestSchema = new mongoose.Schema({
//   campaign: { type: mongoose.Schema.Types.ObjectId, ref: 'Campaign', required: true },
//   promoter: { type: mongoose.Schema.Types.ObjectId, ref: 'Promoter', required: true },
//   client: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
//   status: { type: String, enum: ['pending', 'accepted', 'rejected'], default: 'pending' },
// }, { timestamps: true });

// const PromoterRequest = mongoose.model('PromoterRequest', promoterRequestSchema);

// export default PromoterRequest;

// import mongoose from 'mongoose';

// const promoterRequestSchema = new mongoose.Schema({
//   promoterId: { type: mongoose.Schema.Types.ObjectId, ref: 'Promoter', required: true },
//   brand: { type: String, required: true },
//   campaign: { type: String, required: true },
//   status: { type: String, enum: ['pending', 'accepted', 'rejected'], default: 'pending' },
//   createdAt: { type: Date, default: Date.now },
//   updatedAt: { type: Date, default: Date.now },
// });

// // Middleware to update updatedAt on save
// promoterRequestSchema.pre('save', function (next) {
//   this.updatedAt = Date.now();
//   next();
// });

// const PromoterRequest = mongoose.model('PromoterRequest', promoterRequestSchema);
// export default PromoterRequest;


// backend/models/PromoterRequest.js
// backend/models/PromoterRequest.js
// backend/models/PromoterRequest.js
import mongoose from 'mongoose';

const PromoterRequestSchema = new mongoose.Schema({
  promoterId: {
    type: mongoose.Types.ObjectId,
    ref: 'Promoter',
    required: true
  },
  clientId: {
    type: mongoose.Types.ObjectId,
    ref: 'User',
    required: true
  },
  // you can store both brand & campaign info here if you like:
  brand: {
    type: String,
    required: true
  },
  campaign: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ['pending', 'accepted', 'rejected'],
    default: 'pending'
  }
}, {
  timestamps: true
});

export default mongoose.model('PromoterRequest', PromoterRequestSchema);
