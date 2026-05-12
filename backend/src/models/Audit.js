import mongoose from 'mongoose';

const auditSchema = new mongoose.Schema({
  leadId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Lead',
    required: false
  },
  teamSize: {
    type: Number,
    required: true,
    default: 1
  },
  primaryUseCase: {
    type: String,
    enum: ['coding', 'writing', 'research', 'data', 'mixed'],
    required: true
  },
  totalMonthlySpend: {
    type: Number,
    required: true,
    default: 0
  },
  totalMonthlySavings: {
    type: Number,
    required: true,
    default: 0
  },
  totalAnnualSavings: {
    type: Number,
    required: true,
    default: 0
  },
  aiSummary: {
    type: String,
    default: ''
  },
  slug: {
    type: String,
    required: true,
    unique: true
  }
}, { timestamps: true });

export default mongoose.model('Audit', auditSchema);
