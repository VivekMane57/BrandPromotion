import mongoose from 'mongoose';

const earningSchema = new mongoose.Schema({
  promoterId: { type: mongoose.Schema.Types.ObjectId, ref: 'Promoter', required: true },
  brand: { type: String, required: true },
  amount: { type: Number, required: true },
  date: { type: Date, default: Date.now },
});

const Earning = mongoose.model('Earning', earningSchema);
export default Earning;
