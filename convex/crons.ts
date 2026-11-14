import { cronJobs } from "convex/server";
import { internal } from "./_generated/api";

const crons = cronJobs();

crons.interval(
  "sync users from clerk",
  { hours: 1 },
  internal.users.syncAllFromClerk,
  {}
);

export default crons;
