"use client";

import { Badge } from "@/components/ui/badge";
import type { SkinModification } from "@/types/chat";

interface ModificationPreviewProps {
  modification: SkinModification;
}

export function ModificationPreview({ modification }: ModificationPreviewProps) {
  return (
    <div className="rounded-lg border border-border bg-muted/30 p-3">
      <div className="flex items-center gap-2 mb-1">
        <Badge variant="secondary">{modification.type}</Badge>
        {modification.target && (
          <Badge variant="outline">{modification.target}</Badge>
        )}
      </div>
      <p className="text-xs text-muted-foreground">{modification.description}</p>
    </div>
  );
}
