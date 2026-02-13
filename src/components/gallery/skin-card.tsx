"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download, Edit3, Heart, Trash2, Globe, Lock } from "lucide-react";
import type { SkinRecord } from "@/types/skin";
import dynamic from "next/dynamic";

const SkinViewer3D = dynamic(
  () => import("@/components/skin-viewer/skin-viewer-3d").then((m) => m.SkinViewer3D),
  { ssr: false }
);

interface SkinCardProps {
  skin: SkinRecord;
  showActions?: boolean;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
  onDownload?: (id: string) => void;
  onTogglePublic?: (id: string) => void;
}

export function SkinCard({
  skin,
  showActions = false,
  onEdit,
  onDelete,
  onDownload,
  onTogglePublic,
}: SkinCardProps) {
  const imageUrl = skin.image_path
    ? `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/skins/${skin.image_path}`
    : null;

  return (
    <Card className="overflow-hidden group hover:border-primary/20 transition-all duration-500 hover:shadow-[0_0_40px_-15px_rgba(176,102,255,0.3)]">
      <div className="relative flex items-center justify-center bg-muted/30 p-4 overflow-hidden" style={{ minHeight: 180 }}>
        {/* Hover glow behind skin */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none">
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-32 h-32 bg-primary/20 blur-[60px] rounded-full" />
        </div>

        <div className="relative z-10 transition-transform duration-500 group-hover:scale-105">
          {imageUrl ? (
            <SkinViewer3D skinUrl={imageUrl} width={140} height={160} animation="idle" />
          ) : (
            <div className="h-40 w-28 rounded bg-muted animate-pulse" />
          )}
        </div>

        {skin.is_public ? (
          <Badge className="absolute top-3 right-3 backdrop-blur-md" variant="secondary">
            <Globe className="h-3 w-3 mr-1" />
            Public
          </Badge>
        ) : (
          <Badge className="absolute top-3 right-3 backdrop-blur-md" variant="outline">
            <Lock className="h-3 w-3 mr-1" />
            Private
          </Badge>
        )}
      </div>

      <CardContent className="p-4">
        <h3 className="font-display font-bold text-sm truncate">{skin.title}</h3>
        <div className="mt-2 flex items-center gap-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <Heart className="h-3 w-3" />
            {skin.likes_count}
          </span>
          <span className="flex items-center gap-1">
            <Download className="h-3 w-3" />
            {skin.downloads_count}
          </span>
          <Badge variant="outline" className="text-[10px]">
            {skin.model_type}
          </Badge>
        </div>

        {skin.tags.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1">
            {skin.tags.slice(0, 3).map((tag) => (
              <Badge key={tag} variant="secondary" className="text-[10px]">
                {tag}
              </Badge>
            ))}
          </div>
        )}

        {showActions && (
          <div className="mt-3 flex gap-1.5">
            <Button
              variant="secondary"
              size="sm"
              className="flex-1 gap-1.5 text-xs rounded-xl"
              onClick={() => onEdit?.(skin.id)}
            >
              <Edit3 className="h-3 w-3" />
              Edit
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 hover:text-primary"
              onClick={() => onDownload?.(skin.id)}
            >
              <Download className="h-3 w-3" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 hover:text-primary"
              onClick={() => onTogglePublic?.(skin.id)}
            >
              {skin.is_public ? (
                <Lock className="h-3 w-3" />
              ) : (
                <Globe className="h-3 w-3" />
              )}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-muted-foreground hover:text-destructive"
              onClick={() => onDelete?.(skin.id)}
            >
              <Trash2 className="h-3 w-3" />
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
