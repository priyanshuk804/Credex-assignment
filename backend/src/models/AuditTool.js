import mongoose from 'mongoose';

const auditToolSchema = new mongoose.Schema({
  auditId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Audit',
    required: true
  },
  toolName: {
    type: String,
    required: true
  },
  currentPlan: {
    type: String,
    required: true
  },
  monthlySpend: {
    type: Number,
    required: true
  },
  seats: {
    type: Number,
    required: true,
    default: 1
  },
  recommendationAction: {
    type: String,
    enum: ['Keep', 'Downgrade', 'Replace', 'Consolidate'],
    default: 'Keep'
  },
  recommendedAlternative: {
    type: String,
    default: null
  },
  savings: {
    type: Number,
    default: 0
  },
  reasoning: {
    type: String,
    default: ''
  }
}, { timestamps: true });

export default mongoose.model('AuditTool', auditToolSchema);
