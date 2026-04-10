import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  bloodGroup: { type: String },
  location: { type: String },
  isAvailable: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now }
});

const DonorSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  name: { type: String, required: true },
  group: { type: String, required: true },
  location: { type: String, required: true },
  distance: { type: String }, // For demo purposes, we'll store distance
  available: { type: Boolean, default: true },
  lastDonation: { type: Date }
});

const BloodRequestSchema = new mongoose.Schema({
  requesterId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  bloodGroup: { type: String, required: true },
  urgency: { type: String, enum: ['Normal', 'Urgent', 'Emergency'], default: 'Normal' },
  hospitalName: { type: String, required: true },
  requiredDate: { type: Date, required: true },
  status: { type: String, enum: ['Pending', 'Fulfilled', 'Cancelled'], default: 'Pending' },
  createdAt: { type: Date, default: Date.now }
});

export const User = mongoose.model('User', UserSchema);
export const Donor = mongoose.model('Donor', DonorSchema);
export const BloodRequest = mongoose.model('BloodRequest', BloodRequestSchema);
