import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

export const createExpense = mutation({
  args: {
    description: v.string(),
    amount: v.number(),
    currency: v.string(),
    groupId: v.optional(v.id("groups")),
    paidBy: v.id("users"),
    category: v.string(),
    date: v.number(),
    receiptUrl: v.optional(v.string()),
    splitType: v.union(v.literal("equal"), v.literal("percentage"), v.literal("exact")),
    splits: v.array(
      v.object({
        userId: v.id("users"),
        amount: v.number(),
        percentage: v.optional(v.number()),
      })
    ),
  },
  handler: async (ctx, args) => {
    const { splits, ...expenseData } = args;

    const expenseId = await ctx.db.insert("expenses", {
      ...expenseData,
      createdAt: Date.now(),
    });

    for (const split of splits) {
      await ctx.db.insert("expenseSplits", {
        expenseId,
        userId: split.userId,
        amount: split.amount,
        percentage: split.percentage,
        settled: false,
      });
    }

    return expenseId;
  },
});

export const getUserExpenses = query({
  args: { userId: v.id("users") },
  handler: async (ctx, args) => {
    const paidExpenses = await ctx.db
      .query("expenses")
      .withIndex("by_user", (q) => q.eq("paidBy", args.userId))
      .order("desc")
      .take(50);

    const splits = await ctx.db
      .query("expenseSplits")
      .withIndex("by_user", (q) => q.eq("userId", args.userId))
      .collect();

    const oweExpenses = await Promise.all(
      splits.map(async (split) => {
        const expense = await ctx.db.get(split.expenseId);
        return expense;
      })
    );

    const allExpenses = [...paidExpenses, ...oweExpenses.filter((e) => e !== null)];
    const uniqueExpenses = Array.from(
      new Map(allExpenses.map((e) => [e!._id, e])).values()
    );

    return uniqueExpenses.sort((a, b) => b!.date - a!.date);
  },
});

export const getGroupExpenses = query({
  args: { groupId: v.id("groups") },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("expenses")
      .withIndex("by_group", (q) => q.eq("groupId", args.groupId))
      .order("desc")
      .collect();
  },
});

export const getExpenseDetails = query({
  args: { expenseId: v.id("expenses") },
  handler: async (ctx, args) => {
    const expense = await ctx.db.get(args.expenseId);
    if (!expense) return null;

    const splits = await ctx.db
      .query("expenseSplits")
      .withIndex("by_expense", (q) => q.eq("expenseId", args.expenseId))
      .collect();

    const splitDetails = await Promise.all(
      splits.map(async (split) => {
        const user = await ctx.db.get(split.userId);
        return {
          ...split,
          user,
        };
      })
    );

    const payer = await ctx.db.get(expense.paidBy);

    return {
      ...expense,
      payer,
      splits: splitDetails,
    };
  },
});

export const settleExpenseSplit = mutation({
  args: {
    splitId: v.id("expenseSplits"),
  },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.splitId, {
      settled: true,
      settledAt: Date.now(),
    });
  },
});

export const getBalances = query({
  args: { userId: v.id("users"), groupId: v.optional(v.id("groups")) },
  handler: async (ctx, args) => {
    const balances = new Map<string, number>();

    let expenses;
    if (args.groupId) {
      expenses = await ctx.db
        .query("expenses")
        .withIndex("by_group", (q) => q.eq("groupId", args.groupId))
        .collect();
    } else {
      expenses = await ctx.db
        .query("expenses")
        .withIndex("by_user", (q) => q.eq("paidBy", args.userId))
        .collect();
    }

    for (const expense of expenses) {
      const splits = await ctx.db
        .query("expenseSplits")
        .withIndex("by_expense", (q) => q.eq("expenseId", expense._id))
        .collect();

      for (const split of splits) {
        if (split.settled) continue;

        if (expense.paidBy === args.userId && split.userId !== args.userId) {
          const key = split.userId;
          balances.set(key, (balances.get(key) || 0) + split.amount);
        } else if (expense.paidBy !== args.userId && split.userId === args.userId) {
          const key = expense.paidBy;
          balances.set(key, (balances.get(key) || 0) - split.amount);
        }
      }
    }

    const balanceArray = await Promise.all(
      Array.from(balances.entries()).map(async ([userId, amount]) => {
        const user = await ctx.db.get(userId as any);
        return {
          userId,
          user,
          amount,
        };
      })
    );

    return balanceArray.sort((a, b) => Math.abs(b.amount) - Math.abs(a.amount));
  },
});
