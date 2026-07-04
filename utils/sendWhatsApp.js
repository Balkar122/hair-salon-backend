const twilio = require("twilio");

const client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);

const sendWhatsApp = async (to, message) => {
  try {
    // Ensure number is in E.164 format with country code, e.g. +919779427880
    const formattedTo = to.startsWith("+") ? to : `+91${to}`;

    await client.messages.create({
      from: process.env.TWILIO_WHATSAPP_NUMBER,
      to: `whatsapp:${formattedTo}`,
      body: message,
    });

    console.log(`✅ WhatsApp message sent to ${formattedTo}`);
  } catch (err) {
    console.error("❌ WhatsApp failed:", err.message);
  }
};

module.exports = sendWhatsApp;