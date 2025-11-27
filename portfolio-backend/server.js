const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
require('dotenv').config();

const app = express();

// CORS for Netlify frontend (replace or add origins if needed)
app.use(cors({
  origin: process.env.CLIENT_ORIGIN || "https://smprofolio.netlify.app",
  methods: ["POST"],
  allowedHeaders: ["Content-Type"],
}));

app.use(express.json());

// Email Transporter (Gmail App Password recommended)
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// Verify transporter
transporter.verify((err, success) => {
  if (err) {
    console.error("❌ Email config error:", err);
  } else {
    console.log("✅ Email transporter ready. Sending from:", process.env.EMAIL_USER);
  }
});

// Contact endpoint: receives user email and sends it to the admin (you)
app.post("/contact", async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }

    const adminMail = {
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      replyTo: email,
      subject: `Portfolio Contact: ${subject}`,
      html: `
        <h3>New Message From Portfolio</h3>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Subject:</strong> ${subject}</p>
        <p><strong>Message:</strong></p>
        <p style="white-space: pre-wrap;">${message}</p>
      `,
    };

    await transporter.sendMail(adminMail);

    // Optional: send confirmation to user (disabled by default)
    // await transporter.sendMail({
    //   from: process.env.EMAIL_USER,
    //   to: email,
    //   subject: "Thanks — We received your message",
    //   html: `<p>Hi ${name},<br/>Thanks for contacting. I'll reply soon.</p>`,
    // });

    return res.json({ success: true, message: "Message sent successfully!" });
  } catch (error) {
    console.error("❌ Send error:", error);
    return res.status(500).json({ success: false, message: "Server error while sending email" });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Backend running on port ${PORT}`));
