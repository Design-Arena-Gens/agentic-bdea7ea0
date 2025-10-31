"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Users } from "lucide-react";
import Link from "next/link";

export default function GroupsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">Groups</h1>
          <p className="text-muted-foreground">Manage your expense groups</p>
        </div>
        <Link href="/dashboard/groups/new">
          <Button className="gap-2">
            <Plus className="w-4 h-4" /> Create Group
          </Button>
        </Link>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="glass text-center py-12">
          <CardContent>
            <Users className="w-16 h-16 mx-auto mb-4 text-muted-foreground opacity-50" />
            <p className="text-muted-foreground mb-4">No groups yet</p>
            <Link href="/dashboard/groups/new">
              <Button variant="outline">Create Your First Group</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
