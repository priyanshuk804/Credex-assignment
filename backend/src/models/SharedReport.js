import mongoose from 'mongoose';

const sharedReportSchema = new mongoose.Schema({
  auditId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Audit',
    required: true
  },
  slug: {
    type: String,
    required: true,
    unique: true
  },
  views: {
    type: Number,
    default: 0
  }
}, { timestamps: true });

export default mongoose.model('SharedReport', sharedReportSchema);
