"use client";

import { Textarea } from "@/components/ui/textarea";

interface TextPromptInputProps {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

export function TextPromptInput({ value, onChange, disabled }: TextPromptInputProps) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium">Describe your character</label>
      <Textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder='e.g., "A warrior with iron armor, red cape, and a scar across the left eye"'
        className="min-h-[120px]"
        maxLength={500}
        disabled={disabled}
      />
      <p className="text-xs text-muted-foreground text-right">
        {value.length}/500
      </p>
    </div>
  );
}
