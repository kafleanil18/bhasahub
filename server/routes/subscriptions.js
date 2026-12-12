const express = require('express');
const Subscription = require('../models/Subscription');
const User = require('../models/User');
const Course = require('../models/Course');
const { requireAuth, requireAdmin } = require('../middleware/auth');
const { logActivity } = require('../utils/auditLog');
const { activePass } = require('../utils/platformAccess');

const router = express.Router();

// GET /api/subscriptions/students — admin: list all registered students
router.get('/students', requireAuth, requireAdmin, async (req, res) => {
  try {
    const students = await User.find({ role: 'student' })
      .select('name email createdAt')
      .sort({ createdAt: -1 });
    res.json(students);
  } catch {
    res.status(500).json({ error: 'Could not load students' });
  }
});

// GET /api/subscriptions/all — admin: every subscription, with user + course populated
router.get('/all', requireAuth, requireAdmin, async (req, res) => {
  try {
    const subs = await Subscription.find()
      .populate('user', 'name email')
      .populate('course', 'title level')
      .sort({ createdAt: -1 });
    res.json(subs);
  } catch {
    res.status(500).json({ error: 'Could not load subscriptions' });
  }
});

// POST /api/subscriptions — admin: grant access
// body: { userId, courseId, days }
router.post('/', requireAuth, requireAdmin, async (req, res) => {
  try {
    const { userId, courseId, days } = req.body;
    if (!userId || !courseId || !days) {
      return res.status(400).json({ error: 'userId, courseId and days are required' });
    }
    const now = new Date();
    // if an active sub exists, extend from its expiry; else from now
    let existing = await Subscription.findOne({ user: userId, course: courseId });
    const base = existing && existing.expiresAt > now ? existing.expiresAt : now;
    const expiresAt = new Date(base.getTime() + Number(days) * 24 * 60 * 60 * 1000);

    if (existing) {
      existing.expiresAt = expiresAt;
      existing.grantedBy = req.user.id;
      await existing.save();
    } else {
      existing = await Subscription.create({
        user: userId, course: courseId, expiresAt, grantedBy: req.user.id,
      });
    }
    const [grantedUser, grantedCourse] = await Promise.all([
      User.findById(userId).select('name'),
      Course.findById(courseId).select('title'),
    ]);
    logActivity(req, {
      action: 'grant',
      resourceType: 'subscription',
      resourceId: existing._id,
      label: `${grantedUser ? grantedUser.name : 'Unknown'} → ${grantedCourse ? grantedCourse.title : 'Unknown'} (${days}d)`,
    });
    res.status(201).json(existing);
  } catch {
    res.status(500).json({ error: 'Could not grant access' });
  }
});

// DELETE /api/subscriptions/:id — admin: revoke
router.delete('/:id', requireAuth, requireAdmin, async (req, res) => {
  try {
    const sub = await Subscription.findById(req.params.id)
      .populate('user', 'name')
      .populate('course', 'title');
    await Subscription.findByIdAndDelete(req.params.id);
    if (sub) {
      logActivity(req, {
        action: 'revoke',
        resourceType: 'subscription',
        resourceId: sub._id,
        label: `${sub.user ? sub.user.name : 'Unknown'} → ${sub.course ? sub.course.title : 'Unknown'}`,
      });
    }
    res.json({ message: 'Access revoked' });
  } catch {
    res.status(500).json({ error: 'Could not revoke access' });
  }
});

// GET /api/subscriptions/my — logged-in student: their active subscriptions
router.get('/my', requireAuth, async (req, res) => {
  try {
    const now = new Date();
    const [subs, pass] = await Promise.all([
      Subscription.find({ user: req.user.id, expiresAt: { $gt: now } }).populate('course', 'title level'),
      activePass(req.user.id),
    ]);
    if (!pass) return res.json(subs);
    // A whole-platform plan covers every published course, so list each one.
    const courses = await Course.find({ published: true }).select('title level').lean();
    const byCourse = new Map(subs.filter(sub => sub.course).map(sub => [String(sub.course._id), sub]));
    res.json(courses.map(course => {
      const sub = byCourse.get(String(course._id));
      if (pass.expiresAt && sub && sub.expiresAt > pass.expiresAt) return sub;
      return { _id: `plan-${course._id}`, user: req.user.id, course, expiresAt: pass.expiresAt, lifetime: pass.plan === 'lifetime', plan: true };
    }));
  } catch {
    res.status(500).json({ error: 'Could not load your access' });
  }
});

// GET /api/subscriptions/check/:courseId — does the logged-in user have active access?
router.get('/check/:courseId', requireAuth, async (req, res) => {
  try {
    const now = new Date();
    const sub = await Subscription.findOne({
      user: req.user.id,
      course: req.params.courseId,
      expiresAt: { $gt: now },
    });
    const pass = await activePass(req.user.id);
    if (pass && await Course.exists({ _id: req.params.courseId, published: true })) {
      const expiresAt = pass.expiresAt && sub && sub.expiresAt > pass.expiresAt ? sub.expiresAt : pass.expiresAt;
      return res.json({ hasAccess: true, expiresAt, lifetime: pass.plan === 'lifetime', plan: true });
    }
    res.json({ hasAccess: !!sub, expiresAt: sub ? sub.expiresAt : null });
  } catch {
    res.status(500).json({ error: 'Could not check access' });
  }
});

module.exports = router;