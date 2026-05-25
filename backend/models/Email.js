const mongoose = require("mongoose");

const emailSchema = new mongoose.Schema(
  {
    prospectName: {
      type: String,
      required: true,
      trim: true,
    },
    prospectCompany: {
      type: String,
      required: true,
      trim: true,
    },
    prospectRole: {
      type: String,
      required: true,
      trim: true,
    },
    senderName: {
      type: String,
      required: true,
      trim: true,
    },
    senderProduct: {
      type: String,
      required: true,
      trim: true,
    },
    tone: {
      type: String,
      enum: ["professional", "friendly", "bold", "casual", "persuasive"],
      default: "professional",
    },
    additionalContext: {
      type: String,
      trim: true,
      default: "",
    },
    generatedEmail: {
      subject: { type: String, required: true },
      body: { type: String, required: true },
    },
    wordCount: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Email", emailSchema);
