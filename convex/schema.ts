import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  users: defineTable({
    clerkId: v.string(),
    email: v.string(),
    name: v.string(),
    imageUrl: v.optional(v.string()),
    preferredLanguage: v.optional(v.string()),
  }).index("by_clerk_id", ["clerkId"]),

  groups: defineTable({
    name: v.string(),
    description: v.optional(v.string()),
    createdBy: v.id("users"),
    currency: v.string(),
    imageUrl: v.optional(v.string()),
    createdAt: v.number(),
  }),

  groupMembers: defineTable({
    groupId: v.id("groups"),
    userId: v.id("users"),
    role: v.union(v.literal("admin"), v.literal("member")),
    joinedAt: v.number(),
  })
    .index("by_group", ["groupId"])
    .index("by_user", ["userId"])
    .index("by_group_and_user", ["groupId", "userId"]),

  expenses: defineTable({
    description: v.string(),
    amount: v.number(),
    currency: v.string(),
    groupId: v.optional(v.id("groups")),
    paidBy: v.id("users"),
    category: v.string(),
    date: v.number(),
    receiptUrl: v.optional(v.string()),
    splitType: v.union(v.literal("equal"), v.literal("percentage"), v.literal("exact")),
    createdAt: v.number(),
  })
    .index("by_group", ["groupId"])
    .index("by_user", ["paidBy"])
    .index("by_date", ["date"]),

  expenseSplits: defineTable({
    expenseId: v.id("expenses"),
    userId: v.id("users"),
    amount: v.number(),
    percentage: v.optional(v.number()),
    settled: v.boolean(),
    settledAt: v.optional(v.number()),
  })
    .index("by_expense", ["expenseId"])
    .index("by_user", ["userId"])
    .index("by_user_and_settled", ["userId", "settled"]),

  settlements: defineTable({
    groupId: v.optional(v.id("groups")),
    fromUserId: v.id("users"),
    toUserId: v.id("users"),
    amount: v.number(),
    currency: v.string(),
    settledAt: v.number(),
    note: v.optional(v.string()),
  })
    .index("by_group", ["groupId"])
    .index("by_from_user", ["fromUserId"])
    .index("by_to_user", ["toUserId"]),

  budgets: defineTable({
    userId: v.id("users"),
    groupId: v.optional(v.id("groups")),
    category: v.string(),
    amount: v.number(),
    period: v.union(v.literal("weekly"), v.literal("monthly"), v.literal("yearly")),
    startDate: v.number(),
    alertThreshold: v.number(), // percentage
  })
    .index("by_user", ["userId"])
    .index("by_group", ["groupId"]),

  aiInsights: defineTable({
    userId: v.id("users"),
    groupId: v.optional(v.id("groups")),
    type: v.union(
      v.literal("spending_pattern"),
      v.literal("budget_alert"),
      v.literal("saving_tip"),
      v.literal("monthly_summary"),
      v.literal("trip_report")
    ),
    content: v.string(),
    metadata: v.optional(v.string()),
    createdAt: v.number(),
    read: v.boolean(),
  })
    .index("by_user", ["userId"])
    .index("by_group", ["groupId"])
    .index("by_user_and_read", ["userId", "read"]),

  chatMessages: defineTable({
    userId: v.id("users"),
    message: v.string(),
    response: v.string(),
    timestamp: v.number(),
  }).index("by_user", ["userId"]),
});
