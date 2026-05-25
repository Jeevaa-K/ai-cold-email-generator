const Email = require("../models/Email");
const { generateEmail } = require("../services/claudeService");

const generate = async (req, res, next) => {
  try {
    console.log("📩 Request body:", req.body);

    const {
      senderName, senderRole, senderCompany,
      recipientName, recipientRole, recipientCompany,
      goal, tone, additionalContext,
    } = req.body;

    if (!senderName || !recipientName || !recipientCompany || !goal) {
      return res.status(400).json({ error: "Please fill in all required fields." });
    }

    console.log("✅ Calling Gemini...");

    const generatedEmail = await generateEmail({
      senderName, senderRole: senderRole || "",
      senderCompany: senderCompany || "",
      recipientName, recipientRole: recipientRole || "",
      recipientCompany, goal,
      tone: tone || "professional",
      additionalContext: additionalContext || "",
    });

    const wordCount = generatedEmail.body.split(/\s+/).filter(Boolean).length;

    const saved = await Email.create({
      prospectName: recipientName,
      prospectCompany: recipientCompany,
      prospectRole: recipientRole || "",
      senderName,
      senderProduct: goal,
      tone: (tone || "professional").toLowerCase(),
      additionalContext: additionalContext || "",
      generatedEmail,
      wordCount,
    });

    console.log("✅ Email generated and saved!");

    res.status(201).json({
      success: true,
      data: {
        id: saved._id,
        subject: generatedEmail.subject,
        body: generatedEmail.body,
        wordCount,
        createdAt: saved.createdAt,
      },
    });
  } catch (err) {
    console.error("❌ Error:", err.message);
    next(err);
  }
};

module.exports = { generate };
