/* eslint-disable */
/**
 * Generated `api` utility.
 *
 * THIS CODE IS AUTOMATICALLY GENERATED.
 *
 * To regenerate, run `npx convex dev`.
 * @module
 */

import type * as articles from "../articles.js";
import type * as categories from "../categories.js";
import type * as chat from "../chat.js";
import type * as clients from "../clients.js";
import type * as crons from "../crons.js";
import type * as documents from "../documents.js";
import type * as http from "../http.js";
import type * as invoices from "../invoices.js";
import type * as payments from "../payments.js";
import type * as projects from "../projects.js";
import type * as quotations from "../quotations.js";
import type * as search from "../search.js";
import type * as seed from "../seed.js";
import type * as seedArticlesData from "../seedArticlesData.js";
import type * as seedProjectsData from "../seedProjectsData.js";
import type * as seedServicesData from "../seedServicesData.js";
import type * as services from "../services.js";
import type * as siteSettings from "../siteSettings.js";
import type * as tasks from "../tasks.js";
import type * as users from "../users.js";

import type {
  ApiFromModules,
  FilterApi,
  FunctionReference,
} from "convex/server";

declare const fullApi: ApiFromModules<{
  articles: typeof articles;
  categories: typeof categories;
  chat: typeof chat;
  clients: typeof clients;
  crons: typeof crons;
  documents: typeof documents;
  http: typeof http;
  invoices: typeof invoices;
  payments: typeof payments;
  projects: typeof projects;
  quotations: typeof quotations;
  search: typeof search;
  seed: typeof seed;
  seedArticlesData: typeof seedArticlesData;
  seedProjectsData: typeof seedProjectsData;
  seedServicesData: typeof seedServicesData;
  services: typeof services;
  siteSettings: typeof siteSettings;
  tasks: typeof tasks;
  users: typeof users;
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

export declare const components: {};
