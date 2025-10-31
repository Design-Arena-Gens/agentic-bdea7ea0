"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Globe } from "lucide-react";
import toast from "react-hot-toast";

const languages = [
  { code: "en", name: "English" },
  { code: "es", name: "Spanish" },
  { code: "fr", name: "French" },
  { code: "de", name: "German" },
  { code: "hi", name: "Hindi" },
  { code: "zh", name: "Chinese" },
];

export default function SettingsPage() {
  const handleLanguageChange = (language: string) => {
    // TODO: Update user language preference in Convex
    toast.success(`Language changed to ${language}`);
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <h1 className="text-3xl font-bold mb-8">Settings</h1>

      <div className="space-y-6">
        <Card className="glass">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Globe className="w-5 h-5" />
              Language Preferences
            </CardTitle>
            <CardDescription>
              AI insights and reports will be generated in your preferred language
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <Label htmlFor="language">Preferred Language</Label>
                <Select onValueChange={handleLanguageChange} defaultValue="en">
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {languages.map((lang) => (
                      <SelectItem key={lang.code} value={lang.code}>
                        {lang.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass">
          <CardHeader>
            <CardTitle>Budget Alerts</CardTitle>
            <CardDescription>
              Receive email notifications when approaching budget limits
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline">Configure Alerts</Button>
          </CardContent>
        </Card>

        <Card className="glass">
          <CardHeader>
            <CardTitle>Export Data</CardTitle>
            <CardDescription>
              Download your expense data and reports
            </CardDescription>
          </CardHeader>
          <CardContent className="flex gap-2">
            <Button variant="outline">Export CSV</Button>
            <Button variant="outline">Generate PDF Report</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
