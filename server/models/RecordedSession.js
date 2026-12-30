const mongoose = require('mongoose');

const schema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 160 },
  description: { type: String, default: '', maxlength: 3000 },
  // A calendar date, not a timestamp: students in different timezones see the same class date.
  sessionDate: { type: String, required: true },
  videoUrl: { type: String, required: true, maxlength: 2048 },
  // VooV shared recordings can be protected with an access password; students see it beside the link.
  passcode: { type: String, default: '', trim: true, maxlength: 64 },
  // live-class: every student in live classes can watch. selected: only allowedStudents.
  audience: { type: String, enum: ['live-class', 'selected'], default: 'selected' },
  allowedStudents: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  // manual: pasted on the superadmin page. api: sent by the VooV upload script.
  source: { type: String, enum: ['manual', 'api'], default: 'manual' },
  // The upload script's own id for a recording, so a retried upload does not add it twice.
  externalId: { type: String, trim: true, maxlength: 200 },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
}, { timestamps: true });
schema.index({ allowedStudents: 1, sessionDate: -1 });
schema.index({ audience: 1, sessionDate: -1 });
schema.index({ externalId: 1 }, { unique: true, partialFilterExpression: { externalId: { $type: 'string' } } });
module.exports = mongoose.model('RecordedSession', schema);
