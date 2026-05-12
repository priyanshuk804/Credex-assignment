import mongoose from 'mongoose';

const leadSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true
  },
  companyName: {
    type: String,
    trim: true,
    default: ''
  },
  role: {
    type: String,
    trim: true,
    default: ''
  },
  teamSize: {
    type: Number,
    default: 1
  }
}, { timestamps: true });

export default mongoose.model('Lead', leadSchema);
