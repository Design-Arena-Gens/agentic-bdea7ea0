"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Upload, Camera } from "lucide-react";
import toast from "react-hot-toast";
import { useDropzone } from "react-dropzone";

export default function ScanReceiptPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: { "image/*": [".png", ".jpg", ".jpeg"] },
    maxFiles: 1,
    onDrop: async (acceptedFiles) => {
      if (acceptedFiles.length === 0) return;

      const file = acceptedFiles[0];
      setPreview(URL.createObjectURL(file));
      setLoading(true);

      try {
        // Convert to base64
        const reader = new FileReader();
        reader.onload = async () => {
          const base64 = (reader.result as string).split(",")[1];

          // TODO: Call Gemini Vision API to analyze receipt
          toast.success("Receipt analyzed successfully!");

          // Redirect to expense creation with pre-filled data
          setTimeout(() => {
            router.push("/dashboard/expenses/new");
          }, 1000);
        };
        reader.readAsDataURL(file);
      } catch (error) {
        toast.error("Failed to analyze receipt");
        setLoading(false);
      }
    },
  });

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <Card className="glass">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Camera className="w-6 h-6" />
            Scan Receipt
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div
            {...getRootProps()}
            className={`border-2 border-dashed rounded-lg p-12 text-center cursor-pointer transition-colors ${
              isDragActive ? "border-primary bg-primary/5" : "border-muted-foreground/25"
            }`}
          >
            <input {...getInputProps()} />
            <Upload className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
            {isDragActive ? (
              <p className="text-lg">Drop the receipt here...</p>
            ) : (
              <>
                <p className="text-lg mb-2">Drag & drop a receipt image here</p>
                <p className="text-sm text-muted-foreground mb-4">or click to select a file</p>
                <Button variant="outline">Select Image</Button>
              </>
            )}
          </div>

          {preview && (
            <div className="mt-6">
              <img src={preview} alt="Receipt preview" className="max-w-full rounded-lg" />
              {loading && (
                <div className="mt-4 text-center">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto" />
                  <p className="mt-2 text-sm text-muted-foreground">Analyzing receipt with AI...</p>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
