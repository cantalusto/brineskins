"use client";

import { useCallback, useState } from "react";
import { Upload, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { validateFileUpload } from "@/lib/utils/validation";
import { fileToBase64 } from "@/lib/utils/image";
import { toast } from "sonner";

interface PhotoUploadProps {
  onPhotoSelected: (base64: string) => void;
  disabled?: boolean;
}

export function PhotoUpload({ onPhotoSelected, disabled }: PhotoUploadProps) {
  const [preview, setPreview] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = useCallback(
    async (file: File) => {
      const error = validateFileUpload(file);
      if (error) {
        toast.error(error);
        return;
      }
      const base64 = await fileToBase64(file);
      setPreview(base64);
      onPhotoSelected(base64);
    },
    [onPhotoSelected]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const clear = () => {
    setPreview(null);
  };

  return (
    <div
      className={`relative rounded-xl border-2 border-dashed transition-colors ${
        isDragging
          ? "border-primary bg-primary/5"
          : "border-border hover:border-primary/50"
      } ${disabled ? "pointer-events-none opacity-50" : ""}`}
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
    >
      {preview ? (
        <div className="relative p-4">
          <img
            src={preview}
            alt="Upload preview"
            className="mx-auto max-h-64 rounded-lg object-contain"
          />
          <Button
            variant="destructive"
            size="icon"
            className="absolute right-2 top-2 h-8 w-8"
            onClick={clear}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      ) : (
        <label className="flex cursor-pointer flex-col items-center gap-3 p-8">
          <div className="rounded-full bg-muted p-4">
            <Upload className="h-8 w-8 text-muted-foreground" />
          </div>
          <div className="text-center">
            <p className="font-medium">Drop your photo here or click to upload</p>
            <p className="mt-1 text-sm text-muted-foreground">
              PNG, JPEG or WebP up to 5MB
            </p>
          </div>
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp"
            className="hidden"
            onChange={handleChange}
          />
        </label>
      )}
    </div>
  );
}
