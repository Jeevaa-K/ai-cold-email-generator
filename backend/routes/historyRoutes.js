const express = require("express");
const router = express.Router();
const Email = require("../models/Email");

// GET /api/history — fetch all generated emails (newest first)
router.get("/", async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const [emails, total] = await Promise.all([
      Email.find()
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .select("prospectName prospectCompany prospectRole tone generatedEmail wordCount createdAt"),
      Email.countDocuments(),
    ]);

    res.json({
      success: true,
      data: emails,
      pagination: {
        total,
        page,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/history/:id — fetch single email
router.get("/:id", async (req, res, next) => {
  try {
    const email = await Email.findById(req.params.id);
    if (!email) {
      return res.status(404).json({ error: "Email not found" });
    }
    res.json({ success: true, data: email });
  } catch (err) {
    next(err);
  }
});

// DELETE /api/history/:id — delete single email
router.delete("/:id", async (req, res, next) => {
  try {
    const email = await Email.findByIdAndDelete(req.params.id);
    if (!email) {
      return res.status(404).json({ error: "Email not found" });
    }
    res.json({ success: true, message: "Email deleted successfully" });
  } catch (err) {
    next(err);
  }
});

// DELETE /api/history — clear all history
router.delete("/", async (req, res, next) => {
  try {
    await Email.deleteMany({});
    res.json({ success: true, message: "All history cleared" });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
