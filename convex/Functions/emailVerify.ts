import { v } from "convex/values";
import { mutation, query } from "../_generated/server";

const CODE_EXPIRE_TIME = 5 * 60 * 1000;

// Create verification code
export const createEmailVerification = mutation({
  args: {
    email: v.string(),
  },
  handler: async (ctx, args) => {
    const emailIsExist = await ctx.db
      .query("EmailVerification")
      .withIndex("Email", (q) => q.eq("Email", args.email))
      .unique();

    if (emailIsExist) {
      await ctx.db.patch(emailIsExist._id, {
        code: Math.floor(Math.random() * 900000) + 100000,
        attempts: 0,
        ExpiredAt: Date.now() + CODE_EXPIRE_TIME,
      });

      return emailIsExist._id;
    }

    return await ctx.db.insert("EmailVerification", {
      Email: args.email,
      code: Math.floor(Math.random() * 900000) + 100000,
      attempts: 0,
      ExpiredAt: Date.now() + CODE_EXPIRE_TIME,
    });
  },
});

// Get verification record by email
export const getEmailVerification = query({
  args: {
    email: v.string(),
  },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("EmailVerification")
      .withIndex("Email", (q) => q.eq("Email", args.email))
      .unique();
  },
});

// Increase attempts
export const increaseAttempts = mutation({
  args: {
    id: v.id("EmailVerification"),
  },
  handler: async (ctx, args) => {
    const record = await ctx.db.get(args.id);

    if (!record) throw new Error("Verification code not found.");

    await ctx.db.patch(args.id, {
      attempts: record.attempts + 1,
    });
  },
});

// Generate new code (Resend)
export const regenerateCode = mutation({
  args: {
    id: v.id("EmailVerification"),
  },
  handler: async (ctx, args) => {
    const record = await ctx.db.get(args.id);

    if (!record) throw new Error("Verification code not found.");

    await ctx.db.patch(args.id, {
      code: Math.floor(Math.random() * 900000) + 100000,
      attempts: 0,
      ExpiredAt: Date.now() + CODE_EXPIRE_TIME,
    });
  },
});

// Delete verification record
export const deleteEmailVerification = mutation({
  args: {
    id: v.id("EmailVerification"),
  },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.id);
  },
});
