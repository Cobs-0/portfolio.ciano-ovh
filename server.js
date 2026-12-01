import express from "express";
import nodemailer from "nodemailer";

const app = express();
app.use(express.json());
app.use(express.static("."));

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT || 587),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

app.post("/api/contact", async (req, res) => {
  const { name, email, topic, message, mode, website } = req.body || {};

  // Silently accept bot honeypot submissions
  if (website) {
    return res.status(200).json({ ok: true });
  }

  if (!name || !email || !message) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  const prefix = mode === "film" ? "[FILM]" : "[DEV]";
  const subjectLine = `${prefix} ${topic || "Portfolio Contact"} — from ${name}`;

  try {
    await transporter.sendMail({
      from: process.env.SMTP_FROM || process.env.SMTP_USER,
      to: "cianob7@gmail.com",
      replyTo: email,
      subject: subjectLine,
      text: `Name: ${name}\nEmail: ${email}\nMode: ${mode || "cs"}\nTopic: ${topic || "(none)"}\n\n${message}`,
    });
    res.status(200).json({ ok: true });
  } catch (err) {
    console.error("Contact mail error:", err);
    res.status(500).json({ error: "Failed to send message" });
  }
});

app.listen(3001, "127.0.0.1", () => {
  console.log("Listening on http://127.0.0.1:3001");
});
