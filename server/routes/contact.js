import express from 'express';
import Contact from '../models/Contact.js';

const router = express.Router();

// ── POST /api/contact ─────────────────────────────────────────────────────────
// Validate, save a new submission, return created document
router.post('/', async (req, res) => {
  try {
    const { name, email, message } = req.body;

    // Basic presence check (Mongoose schema handles detailed validation)
    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        error: 'All fields (name, email, message) are required.',
      });
    }

    const contact = new Contact({ name, email, message });
    await contact.save();

    return res.status(201).json({
      success: true,
      message: 'Form submitted successfully. Thank you for connecting with She Can Foundation!',
      data: {
        id: contact._id,
        name: contact.name,
        status: contact.status,
        createdAt: contact.createdAt,
      },
    });
  } catch (err) {
    // Mongoose validation errors → friendly 400
    if (err.name === 'ValidationError') {
      const messages = Object.values(err.errors).map((e) => e.message);
      return res.status(400).json({ success: false, error: messages.join('. ') });
    }
    console.error('[POST /api/contact]', err);
    return res.status(500).json({ success: false, error: 'Server error. Please try again later.' });
  }
});

// ── GET /api/contact ──────────────────────────────────────────────────────────
// Return all submissions sorted newest-first (for admin dashboard)
router.get('/', async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 }).lean();
    return res.status(200).json({ success: true, count: contacts.length, data: contacts });
  } catch (err) {
    console.error('[GET /api/contact]', err);
    return res.status(500).json({ success: false, error: 'Server error. Please try again later.' });
  }
});

// ── PATCH /api/contact/:id/status ─────────────────────────────────────────────
// Update status from Admin Dashboard (New → Read → Replied → Archived)
router.patch('/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    const validStatuses = ['New Inquiry', 'Reviewed', 'Contacted', 'Resolved'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ success: false, error: 'Invalid status value.' });
    }
    const contact = await Contact.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    if (!contact) return res.status(404).json({ success: false, error: 'Submission not found.' });
    return res.status(200).json({ success: true, data: contact });
  } catch (err) {
    console.error('[PATCH /api/contact/:id/status]', err);
    return res.status(500).json({ success: false, error: 'Server error.' });
  }
});

export default router;
