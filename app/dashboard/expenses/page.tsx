"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Receipt } from "lucide-react";
import Link from "next/link";

export default function ExpensesPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">Expenses</h1>
          <p className="text-muted-foreground">Track all your expenses</p>
        </div>
        <Link href="/dashboard/expenses/new">
          <Button className="gap-2">
            <Plus className="w-4 h-4" /> Add Expense
          </Button>
        </Link>
      </div>

      <Card className="glass">
        <CardContent className="text-center py-12">
          <Receipt className="w-16 h-16 mx-auto mb-4 text-muted-foreground opacity-50" />
          <p className="text-muted-foreground mb-4">No expenses yet</p>
          <Link href="/dashboard/expenses/new">
            <Button variant="outline">Add Your First Expense</Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
