import mongoose from 'mongoose';

const promoterProfileSchema = new mongoose.Schema({
  promoterId: { type: mongoose.Schema.Types.ObjectId, ref: 'Promoter', required: true },
  name: { type: String, required: true },
  email: { type: String, required: true },
  followers: { type: Number, default: 0 },
  industry: { type: String, default: 'N/A' },
  bio: { type: String, default: '' },
});

const PromoterProfile = mongoose.model('PromoterProfile', promoterProfileSchema);
export default PromoterProfile;
