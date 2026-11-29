const express = require('express');
const SiteSettings = require('../models/SiteSettings');
const { MAX_CONVERSATION_LESSONS, conversationLessonIdMatches } = require('../utils/conversationLessons');
const { requireAuth, requireSuperAdmin } = require('../middleware/auth');
const { logActivity } = require('../utils/auditLog');

const router = express.Router();

// GET /api/settings — public: site-wide settings (e.g. welcome video)
router.get('/', async (req, res) => {
  try {
    const settings = await SiteSettings.findOneAndUpdate(
      { key: 'main' },
      {},
      { returnDocument: 'after', upsert: true }
    );
    res.json(settings);
  } catch {
    res.status(500).json({ error: 'Could not load site settings' });
  }
});

// PUT /api/settings — super admin: update the welcome video
router.put('/', requireAuth, requireSuperAdmin, async (req, res) => {
  try {
    const updateFields = {};
    if (req.body.welcomeVideoUrl !== undefined) updateFields.welcomeVideoUrl = req.body.welcomeVideoUrl;
    if (req.body.conversationLessons !== undefined) {
      if (!Array.isArray(req.body.conversationLessons) || req.body.conversationLessons.length > MAX_CONVERSATION_LESSONS) {
        return res.status(400).json({ error: `Conversation lessons must be a list of up to ${MAX_CONVERSATION_LESSONS} lessons.` });
      }
      const valid = req.body.conversationLessons.every(lesson =>
        conversationLessonIdMatches(lesson) &&
        typeof lesson.title === 'string' && lesson.title.length <= 120 &&
        Array.isArray(lesson.exchanges) && lesson.exchanges.length <= 100 &&
        lesson.exchanges.every(exchange => Array.isArray(exchange.turns) && exchange.turns.length <= 20 &&
          exchange.turns.every(turn => typeof turn.chinese === 'string' && turn.chinese.length <= 500 &&
            typeof turn.pinyin === 'string' && turn.pinyin.length <= 1000 &&
            typeof turn.english === 'string' && turn.english.length <= 1000 &&
            (!turn.audioUrl || (typeof turn.audioUrl === 'string' && turn.audioUrl.length <= 2000)))) &&
        Array.isArray(lesson.words) && lesson.words.length <= 300
      );
      if (!valid) return res.status(400).json({ error: 'Conversation lesson content is invalid.' });
      updateFields.conversationLessons = req.body.conversationLessons;
    }

    const settings = await SiteSettings.findOneAndUpdate(
      { key: 'main' },
      updateFields,
      { returnDocument: 'after', upsert: true }
    );
    logActivity(req, { action: 'update', resourceType: 'site-settings', resourceId: settings._id, label: updateFields.conversationLessons ? 'Conversation lessons' : 'Welcome video' });
    res.json(settings);
  } catch {
    res.status(500).json({ error: 'Could not update site settings' });
  }
});

module.exports = router;
