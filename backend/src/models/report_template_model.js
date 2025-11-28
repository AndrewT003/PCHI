import mongoose from 'mongoose';

const ReportTemplateSchema = new mongoose.Schema({
  _id: { type: mongoose.Schema.Types.Mixed },
  code: String,
  name: String,
  position: String,
  fields: mongoose.Schema.Types.Mixed,
  schedule: String,
  isActive: Boolean,
}, {
  strict: false,
  collection: 'report-templates',
  timestamps: false
});

export default mongoose.model('ReportTemplate', ReportTemplateSchema);