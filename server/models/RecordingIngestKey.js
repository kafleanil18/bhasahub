const mongoose = require('mongoose');

// The key the superadmin's VooV upload script uses. Only its hash is stored; the key itself is shown once.
const schema = new mongoose.Schema({
  keyHash: { type: String, required: true, unique: true },
  // The first characters, so the superadmin can tell which key a script holds.
  prefix: { type: String, required: true },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  lastUsedAt: { type: Date, default: null },
}, { timestamps: true });
module.exports = mongoose.model('RecordingIngestKey', schema);
