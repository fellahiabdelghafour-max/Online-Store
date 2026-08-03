"use node";

import { action } from "../_generated/server";
import { v } from "convex/values";
import nodemailer from "nodemailer";

export const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

export const sendVerificationEmail = action({
  args: {
    email: v.string(),
    code: v.number(),
  },

  handler: async (_, args) => {
    await transporter.sendMail({
      from: `"Meridian" <${process.env.GMAIL_USER}>`,
      to: args.email,
      subject: "Email Verification",

      html: `
        <div style="font-family:Arial,sans-serif;padding:20px">
          <h2>Email Verification</h2>

          <p>Your verification code is:</p>

          <div
            style="
              font-size:36px;
              font-weight:bold;
              background:#f5f5f5;
              padding:16px;
              text-align:center;
              border-radius:8px;
              letter-spacing:6px;
            "
          >
            ${args.code}
          </div>

          <p style="margin-top:20px">
            This code expires in 5 minutes.
          </p>

          <p>If you didn't request this email, you can safely ignore it.</p>
        </div>
      `,
    });

    console.log("Email sent successfully");
  },
});