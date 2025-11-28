import mongoose from 'mongoose';

const ReportSchema = new mongoose.Schema({
  templateId: { type: Number, required: true },
  officerId: { type: Number, required: true },
  officerEmail: { type: String, required: true },
  position: { type: String, required: true },
  data: { type: mongoose.Schema.Types.Mixed, required: true },
  status: { type: String, default: 'submitted' }
}, {
  collection: 'reports',
  timestamps: true
});

export default mongoose.model('Report', ReportSchema);