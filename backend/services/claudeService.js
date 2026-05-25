const https = require("https");

const generateEmail = async (data) => {
  const { senderName, senderRole, senderCompany, recipientName, recipientRole, recipientCompany, goal, tone, additionalContext } = data;

  const prompt = `Write a cold email. Respond with JSON only, no markdown.

SENDER: ${senderName}, ${senderRole} at ${senderCompany}
RECIPIENT: ${recipientName}, ${recipientRole} at ${recipientCompany}
GOAL: ${goal}
TONE: ${tone}
${additionalContext ? `CONTEXT: ${additionalContext}` : ""}

Return exactly this format:
{"subject": "subject here", "body": "body here with newlines as \\n"}`;

  const payload = JSON.stringify({
    model: "llama-3.3-70b-versatile",
    messages: [
      { role: "system", content: "You are a cold email writer. Only respond with raw JSON. No markdown. No explanation." },
      { role: "user", content: prompt }
    ],
    temperature: 0.7,
    max_tokens: 512,
  });

  return new Promise((resolve, reject) => {
    const req = https.request({
      hostname: "api.groq.com",
      path: "/openai/v1/chat/completions",
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.GROQ_API_KEY}`,
        "Content-Length": Buffer.byteLength(payload),
      },
    }, (res) => {
      let raw = "";
      res.on("data", (chunk) => raw += chunk);
      res.on("end", () => {
        try {
          const json = JSON.parse(raw);
          if (json.error) return reject(new Error(json.error.message));
          let content = json.choices[0].message.content.trim();
          content = content.replace(/^```json\s*/i, "").replace(/^```\s*/i, "").replace(/```\s*$/i, "").trim();
          const match = content.match(/\{[\s\S]*\}/);
          if (match) content = match[0];
          const parsed = JSON.parse(content);
          if (!parsed.subject || !parsed.body) return reject(new Error("Missing subject or body."));
          resolve({ subject: parsed.subject, body: parsed.body });
        } catch (e) {
          reject(new Error("AI returned unexpected format. Try again."));
        }
      });
    });
    req.on("error", reject);
    req.write(payload);
    req.end();
  });
};

module.exports = { generateEmail };
