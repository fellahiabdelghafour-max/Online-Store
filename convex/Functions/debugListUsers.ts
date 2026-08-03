import { query } from "../_generated/server";
import { components } from "../_generated/api";
import { v } from "convex/values";


// Debug function: list users via the Better Auth component
// Uses ctx.runQuery to access component tables from the main app
export const listUsers = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.runQuery(components.betterAuth.users.listUsers);
  },
});

// Check if email exists (callable from the main app)
export const checkEmailExists = query({
  args: { email: v.string() },
  handler: async (ctx, args) => {
    return await ctx.runQuery(
      components.betterAuth.users.checkEmailExists,
      { email: args.email }
    );
  },
});


