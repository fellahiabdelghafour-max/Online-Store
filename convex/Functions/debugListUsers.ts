import { query } from "../betterAuth/_generated/server";

// Debug function: return up to 100 users from Better Auth storage
export const listUsers = query(async (ctx) => {
  return ctx.db.query("user").take(100);
});
