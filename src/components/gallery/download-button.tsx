"use client";

import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { toast } from "sonner";

interface DownloadButtonProps {
  skinUrl: string;
  filename?: string;
  className?: string;
}

export function DownloadButton({
  skinUrl,
  filename = "minecraft-skin.png",
  className,
}: DownloadButtonProps) {
  const handleDownload = async () => {
    try {
      // Validate it's a proper 64x64 skin
      const img = new Image();
      img.crossOrigin = "anonymous";

      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = reject;
        img.src = skinUrl;
      });

      if (img.width !== 64 || img.height !== 64) {
        toast.error("Invalid skin dimensions. Expected 64x64.");
        return;
      }

      const link = document.createElement("a");
      link.download = filename;
      link.href = skinUrl;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      toast.success("Skin downloaded!");
    } catch {
      toast.error("Failed to download skin");
    }
  };

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={handleDownload}
      className={`gap-1.5 ${className}`}
    >
      <Download className="h-4 w-4" />
      Download
    </Button>
  );
}
