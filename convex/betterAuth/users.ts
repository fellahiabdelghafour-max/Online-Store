import { query } from "./_generated/server";
import { v } from "convex/values";

// List users from the Better Auth component tables
// This runs INSIDE the component, so ctx.db.query("user") accesses component data
export const listUsers = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("user").take(100);
  },
});

// Check if an email already exists in the Better Auth user table
export const checkEmailExists = query({
  args: { email: v.string() },
  handler: async (ctx, args) => {
    const normalizedEmail = args.email.trim().toLowerCase();
    const existingUser = await ctx.db
      .query("user")
      .withIndex("email_name", (q) => q.eq("email", normalizedEmail))
      .first();
    return existingUser !== null;
  },
});

// Find user by email
export const findUserByEmail = query({
  args: { email: v.string() },
  handler: async (ctx, args) => {
    const normalizedEmail = args.email.trim().toLowerCase();
    return await ctx.db
      .query("user")
      .withIndex("email_name", (q) => q.eq("email", normalizedEmail))
      .first();
  },
});
