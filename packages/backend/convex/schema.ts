import {defineSchema, defineTable} from "convex/server";
import {v} from "convex/values";

export default defineSchema({
  items: defineTable({
    name: v.string(),
    description: v.optional(v.string()),
    userId: v.string(),
  }).index("by_user", ["userId"]),
});
