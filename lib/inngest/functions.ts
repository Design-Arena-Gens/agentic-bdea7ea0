import { inngest } from "./client";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY || "re_demo");

export const checkBudgetAlerts = inngest.createFunction(
  { id: "check-budget-alerts" },
  { cron: "0 0 * * *" }, // Daily at midnight
  async ({ step }) => {
    await step.run("check-budgets", async () => {
      // Logic to check budgets and send alerts
      console.log("Checking budget alerts...");
    });
  }
);

export const sendPaymentReminder = inngest.createFunction(
  { id: "send-payment-reminder" },
  { event: "expense/payment.reminder" },
  async ({ event, step }) => {
    await step.run("send-email", async () => {
      await resend.emails.send({
        from: "Splitwise AI <onboarding@resend.dev>",
        to: event.data.email,
        subject: "Payment Reminder",
        html: `<p>Hi ${event.data.name},</p>
               <p>This is a friendly reminder about your pending payment of ${event.data.amount}.</p>
               <p>Please settle at your earliest convenience.</p>`,
      });
    });
  }
);

export const generateMonthlyReport = inngest.createFunction(
  { id: "generate-monthly-report" },
  { cron: "0 0 1 * *" }, // First day of each month
  async ({ step }) => {
    await step.run("create-report", async () => {
      console.log("Generating monthly reports...");
    });
  }
);
