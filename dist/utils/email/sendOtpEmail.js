"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendWelcomeEmail = exports.sendForgotPasswordEmail = exports.sendOtpEmail = void 0;
const brevo_1 = require("@getbrevo/brevo");
const brevoApiKey = process.env.BREVO_API_KEY;
const senderEmail = process.env.BREVO_SENDER_EMAIL;
const senderName = process.env.BREVO_SENDER_NAME || "Zingereizer";
if (!brevoApiKey) {
    throw new Error("BREVO_API_KEY is not configured");
}
if (!senderEmail) {
    throw new Error("BREVO_SENDER_EMAIL is not configured");
}
const brevo = new brevo_1.BrevoClient({
    apiKey: brevoApiKey
});
const sender = {
    name: senderName,
    email: senderEmail
};
const sendOtpEmail = async (email, otp) => {
    await brevo.transactionalEmails.sendTransacEmail({
        sender,
        to: [{ email }],
        subject: "Your Zingereizer login OTP",
        htmlContent: `
            <div style="font-family: Arial, sans-serif; line-height: 1.5; color: #111827;">
                <h2>Login verification</h2>
                <p>Your OTP code is:</p>
                <p style="font-size: 28px; font-weight: 700; letter-spacing: 4px;">${otp}</p>
                <p>This code expires in 10 minutes.</p>
            </div>
        `,
        textContent: `Your Zingereizer login OTP is ${otp}. This code expires in 10 minutes.`
    });
};
exports.sendOtpEmail = sendOtpEmail;
const sendForgotPasswordEmail = async (email, otp) => {
    await brevo.transactionalEmails.sendTransacEmail({
        sender,
        to: [{ email }],
        subject: "Reset your Zingereizer password",
        htmlContent: `
            <div style="font-family: Arial, sans-serif; line-height: 1.5; color: #111827;">
                <h2>Password reset</h2>
                <p>Your password reset OTP code is:</p>
                <p style="font-size: 28px; font-weight: 700; letter-spacing: 4px;">${otp}</p>
                <p>This code expires in 3 minutes.</p>
            </div>
        `,
        textContent: `Your Zingereizer password reset OTP is ${otp}. This code expires in 3 minutes.`
    });
};
exports.sendForgotPasswordEmail = sendForgotPasswordEmail;
const sendWelcomeEmail = async (email, userName) => {
    await brevo.transactionalEmails.sendTransacEmail({
        sender,
        to: [{ email, name: userName }],
        subject: "Welcome to Zingereizer",
        htmlContent: `
            <div style="font-family: Arial, sans-serif; line-height: 1.5; color: #111827;">
                <h2>Welcome, ${userName}!</h2>
                <p>Your Zingereizer account is ready.</p>
            </div>
        `,
        textContent: `Welcome, ${userName}! Your Zingereizer account is ready.`
    });
};
exports.sendWelcomeEmail = sendWelcomeEmail;
//# sourceMappingURL=sendOtpEmail.js.map