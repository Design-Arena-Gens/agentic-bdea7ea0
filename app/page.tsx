import { Button } from "@/components/ui/button";
import { ArrowRight, Brain, Users, Receipt, TrendingUp } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary">
      <div className="container mx-auto px-4 py-16">
        <nav className="flex justify-between items-center mb-20">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
            Splitwise AI
          </h1>
          <div className="flex gap-4">
            <Link href="/sign-in">
              <Button variant="ghost">Sign In</Button>
            </Link>
            <Link href="/sign-up">
              <Button>Get Started</Button>
            </Link>
          </div>
        </nav>

        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary via-purple-500 to-pink-500 bg-clip-text text-transparent">
            Smart Expense Management
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            AI-powered expense splitting with real-time insights, smart settlements, and automated reporting
          </p>
          <Link href="/sign-up">
            <Button size="lg" className="gap-2">
              Start Splitting <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-20">
          <div className="glass p-6 rounded-xl">
            <Brain className="w-12 h-12 text-primary mb-4" />
            <h3 className="text-xl font-semibold mb-2">AI Insights</h3>
            <p className="text-muted-foreground">
              Get smart spending analysis and personalized saving tips powered by Gemini AI
            </p>
          </div>

          <div className="glass p-6 rounded-xl">
            <Users className="w-12 h-12 text-primary mb-4" />
            <h3 className="text-xl font-semibold mb-2">Group Expenses</h3>
            <p className="text-muted-foreground">
              Create groups, split bills equally or by custom amounts with real-time sync
            </p>
          </div>

          <div className="glass p-6 rounded-xl">
            <Receipt className="w-12 h-12 text-primary mb-4" />
            <h3 className="text-xl font-semibold mb-2">Receipt Scanner</h3>
            <p className="text-muted-foreground">
              Upload receipts and let AI extract all details automatically
            </p>
          </div>

          <div className="glass p-6 rounded-xl">
            <TrendingUp className="w-12 h-12 text-primary mb-4" />
            <h3 className="text-xl font-semibold mb-2">Smart Settlements</h3>
            <p className="text-muted-foreground">
              Optimize debt settlements with minimum transactions using AI
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
