"use client";

import { useEditorStore } from "@/stores/editor-store";
import { cn } from "@/lib/utils/cn";

const BODY_PARTS = [
  { id: "head", label: "Head" },
  { id: "body", label: "Body" },
  { id: "right_arm", label: "R. Arm" },
  { id: "left_arm", label: "L. Arm" },
  { id: "right_leg", label: "R. Leg" },
  { id: "left_leg", label: "L. Leg" },
];

export function BodyPartSelector() {
  const { selectedBodyPart, setSelectedBodyPart } = useEditorStore();

  return (
    <div className="space-y-2">
      <p className="text-xs font-medium text-muted-foreground uppercase">
        Body Part
      </p>
      <div className="grid grid-cols-2 gap-1">
        <button
          onClick={() => setSelectedBodyPart(null)}
          className={cn(
            "col-span-2 rounded-md border px-2 py-1 text-xs font-medium transition-colors",
            selectedBodyPart === null
              ? "border-primary bg-primary/10 text-primary"
              : "border-border hover:bg-muted"
          )}
        >
          All Parts
        </button>
        {BODY_PARTS.map((part) => (
          <button
            key={part.id}
            onClick={() => setSelectedBodyPart(part.id)}
            className={cn(
              "rounded-md border px-2 py-1 text-xs font-medium transition-colors",
              selectedBodyPart === part.id
                ? "border-primary bg-primary/10 text-primary"
                : "border-border hover:bg-muted"
            )}
          >
            {part.label}
          </button>
        ))}
      </div>
    </div>
  );
}
