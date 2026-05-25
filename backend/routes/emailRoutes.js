const express = require("express");
const router = express.Router();
const { generate } = require("../controllers/emailController");
const { apiLimiter } = require("../middleware/rateLimiter");

// POST /api/email/generate
router.post("/generate", apiLimiter, generate);

module.exports = router;
