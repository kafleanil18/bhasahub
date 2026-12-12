const { isValidObjectId } = require('mongoose');
const Course = require('../models/Course');
const Subscription = require('../models/Subscription');
const PlatformPass = require('../models/PlatformPass');

const activePassFilter = (now = new Date()) => ({
  $or: [{ plan: 'lifetime' }, { expiresAt: { $gt: now } }],
});

async function activePass(userId) {
  if (!userId || !isValidObjectId(userId)) return null;
  return PlatformPass.findOne({ user: userId, ...activePassFilter() }).select('expiresAt plan').lean();
}

// Course ids the user may open: every published course during a plan, otherwise their course subscriptions.
async function accessibleCourseIds(userId) {
  if (await activePass(userId)) return Course.find({ published: true }).distinct('_id');
  return Subscription.find({ user: userId, expiresAt: { $gt: new Date() } }).distinct('course');
}

module.exports = { activePassFilter, activePass, accessibleCourseIds };
