const mongoose = require('mongoose');

// One row per student: with lifetime access or a future expiry, every published course is unlocked.
const platformPassSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    expiresAt: { type: Date, required: function () { return this.plan !== 'lifetime'; } },
    plan: { type: String, default: '' },
    appliedRequests: [{ type: mongoose.Schema.Types.ObjectId, ref: 'PlanRequest' }],
    grantedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  },
  { timestamps: true }
);

module.exports = mongoose.model('PlatformPass', platformPassSchema);
