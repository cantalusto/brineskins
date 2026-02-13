"use client";

import { SkinCard } from "./skin-card";
import type { SkinRecord } from "@/types/skin";

interface SkinGridProps {
  skins: SkinRecord[];
  showActions?: boolean;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
  onDownload?: (id: string) => void;
  onTogglePublic?: (id: string) => void;
  emptyMessage?: string;
}

export function SkinGrid({
  skins,
  showActions = false,
  onEdit,
  onDelete,
  onDownload,
  onTogglePublic,
  emptyMessage = "No skins found",
}: SkinGridProps) {
  if (skins.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border py-16">
        <p className="text-muted-foreground">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {skins.map((skin) => (
        <SkinCard
          key={skin.id}
          skin={skin}
          showActions={showActions}
          onEdit={onEdit}
          onDelete={onDelete}
          onDownload={onDownload}
          onTogglePublic={onTogglePublic}
        />
      ))}
    </div>
  );
}
