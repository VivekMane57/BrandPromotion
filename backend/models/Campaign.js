// import mongoose from 'mongoose';

// const campaignSchema = new mongoose.Schema({
//   name: { type: String, required: true },
//   promoter: { type: mongoose.Schema.Types.ObjectId, ref: 'Promoter', required: true },
//   client: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
//   status: { type: String, enum: ['Draft', 'Active', 'Completed', 'Cancelled'], default: 'Draft' },
//   budget: { type: Number, required: true },
//   startDate: { type: Date },
//   endDate: { type: Date },
//   objective: { type: String },
//   createdAt: { type: Date, default: Date.now },
//   updatedAt: { type: Date, default: Date.now },
// });

// // Update updatedAt on save
// campaignSchema.pre('save', function(next) {
//   this.updatedAt = Date.now();
//   next();
// });

// const Campaign = mongoose.model('Campaign', campaignSchema);
// export default Campaign;

import mongoose from 'mongoose';

const campaignSchema = new mongoose.Schema({
  clientId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  promoterId: { type: mongoose.Schema.Types.ObjectId, ref: 'Promoter', required: true },
  name: { type: String, required: true },
  status: { type: String, default: 'Draft' },
  budget: { type: Number, required: true },
  createdAt: { type: Date, default: Date.now },
});

const Campaign = mongoose.model('Campaign', campaignSchema);
export default Campaign;
