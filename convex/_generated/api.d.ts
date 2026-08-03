/* eslint-disable */
/**
 * Generated `api` utility.
 *
 * THIS CODE IS AUTOMATICALLY GENERATED.
 *
 * To regenerate, run `npx convex dev`.
 * @module
 */

import type * as Functions_Fav from "../Functions/Fav.js";
import type * as Functions_bannerCard from "../Functions/bannerCard.js";
import type * as Functions_cart from "../Functions/cart.js";
import type * as Functions_category from "../Functions/category.js";
import type * as Functions_debugListUsers from "../Functions/debugListUsers.js";
import type * as Functions_emailVerify from "../Functions/emailVerify.js";
import type * as Functions_order from "../Functions/order.js";
import type * as Functions_product from "../Functions/product.js";
import type * as Functions_sendEmail from "../Functions/sendEmail.js";
import type * as http from "../http.js";

import type {
  ApiFromModules,
  FilterApi,
  FunctionReference,
} from "convex/server";

declare const fullApi: ApiFromModules<{
  "Functions/Fav": typeof Functions_Fav;
  "Functions/bannerCard": typeof Functions_bannerCard;
  "Functions/cart": typeof Functions_cart;
  "Functions/category": typeof Functions_category;
  "Functions/debugListUsers": typeof Functions_debugListUsers;
  "Functions/emailVerify": typeof Functions_emailVerify;
  "Functions/order": typeof Functions_order;
  "Functions/product": typeof Functions_product;
  "Functions/sendEmail": typeof Functions_sendEmail;
  http: typeof http;
}>;

/**
 * A utility for referencing Convex functions in your app's public API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = api.myModule.myFunction;
 * ```
 */
export declare const api: FilterApi<
  typeof fullApi,
  FunctionReference<any, "public">
>;

/**
 * A utility for referencing Convex functions in your app's internal API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = internal.myModule.myFunction;
 * ```
 */
export declare const internal: FilterApi<
  typeof fullApi,
  FunctionReference<any, "internal">
>;

export declare const components: {
  betterAuth: import("../betterAuth/_generated/component.js").ComponentApi<"betterAuth">;
};
