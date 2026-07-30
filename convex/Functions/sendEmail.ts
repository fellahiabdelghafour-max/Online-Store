'use node'
import { v } from "convex/values";
import { action } from "../_generated/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export const sendVerificationEmail = action({
  args: {
    email: v.string(),
    code: v.number(),
  },
  handler: async (_, args) => {
    await resend.emails.send({
      from: "onboarding@resend.dev",
      to: args.email,
      subject: "Email verification",
      html: `
        <h2>Email Verification</h2>

        <p>Your verification code is:</p>

        <h1>${args.code}</h1>

        <p>This code expires in 5 minutes.</p>
      `,
    });
    console.log('successful')
  },
});