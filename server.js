const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const nodemailer = require("nodemailer");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// ADMIN SETTINGS
const ADMIN_EMAIL = "motionlab579@gmail.com";
const ADMIN_CODE = "Andrewbear1000";

// Store codes temporarily
let codes = {};

// Email sender (use your Gmail)
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "motionlab579@gmail.com",   // your gmail
    pass: "YOUR_APP_PASSWORD_HERE"   // NOT your real password — use Gmail App Password
  }
});

// Generate random 6‑digit code
function generateCode() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

// SEND CODE
app.post("/send-code", async (req, res) => {
  const { email } = req.body;

  if (!email) return res.json({ success: false, message: "No email provided" });

  let codeToSend;

  // ADMIN LOGIN
  if (email === ADMIN_EMAIL) {
    codeToSend = ADMIN_CODE;
    console.log("Admin login detected.");
  } else {
    codeToSend = generateCode();
  }

  // Save code
  codes[email] = codeToSend;

  // Send email
  try {
    await transporter.sendMail({
      from: "MotionLab Forge <motionlab579@gmail.com>",
      to: email,
      subject: "Your MotionLab Login Code",
      text: `Your login code is: ${codeToSend}`
    });

    res.json({ success: true, message: "Code sent" });
  } catch (err) {
    console.error(err);
    res.json({ success: false, message: "Email failed" });
  }
});

// VERIFY CODE
app.post("/verify-code", (req, res) => {
  const { email, code } = req.body;

  if (!email || !code) {
    return res.json({ success: false, message: "Missing email or code" });
  }

  if (codes[email] && codes[email] === code) {
    delete codes[email];
    return res.json({ success: true, message: "Login successful" });
  }

  res.json({ success: false, message: "Invalid code" });
});

// PORT FOR RENDER
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});
