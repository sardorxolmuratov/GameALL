import {defineSchema,defineTable} from "convex/server";
import {v} from "convex/values";
import {authTables} from "@convex-dev/auth/server";
export default defineSchema({
  ...authTables,
  players: defineTable({user:v.id("users"),nick:v.string(),key:v.string(),best:v.optional(v.number())})
    .index("by_user",["user"]).index("by_key",["key"]),
  finishes:defineTable({user:v.id("users"),route:v.string(),period:v.string(),nick:v.string(),time:v.number(),day:v.string()})
    .index("race",["route","period","time"])
    .index("personal",["user","route","period"]),
  tickets:defineTable({user:v.id("users"),route:v.string()}).index("user",["user"])
});
