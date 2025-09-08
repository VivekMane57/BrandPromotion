import mongoose from 'mongoose';

const promoterApprovalSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
});

const PromoterApproval = mongoose.model('PromoterApproval', promoterApprovalSchema);
export default PromoterApproval;
