import express from "express";
import twilio from "twilio";
import dotenv from "dotenv";

dotenv.config();
const app = express();
app.use(express.json());

// Twilio Client
const client = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);

// API to send SMS
app.post("/send-sms", async (req, res) => {
  try {
    const { phone, message } = req.body;

    if (!phone || !message) {
      return res.status(400).json({
        success: false,
        message: "Phone and message are required",
      });
    }

    const response = await client.messages.create({
      body: message,
      from: process.env.TWILIO_PHONE_NUMBER,
      to: phone, // Example: +91XXXXXXXXXX
    });

    return res.status(200).json({
      success: true,
      message: "SMS sent successfully",
      sid: response.sid, // Twilio message ID
    });
  } catch (error) {
    console.error("SMS Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to send SMS",
      error: error.message,
    });
  }
});

app.listen(process.env.PORT, () => {
  console.log(`🚀 Server running on port ${process.env.PORT}`);
});


// Export app for testing or further usage
