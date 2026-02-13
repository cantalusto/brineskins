"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { SkinGrid } from "@/components/gallery/skin-grid";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { Wand2, FolderOpen } from "lucide-react";
import { toast } from "sonner";
import { motion } from "framer-motion";
import type { SkinRecord } from "@/types/skin";

export default function DashboardPage() {
  const router = useRouter();
  const [skins, setSkins] = useState<SkinRecord[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchSkins = async () => {
    try {
      const res = await fetch("/api/skins");
      const data = await res.json();
      if (data.success) {
        setSkins(data.data);
      }
    } catch {
      toast.error("Failed to load skins");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSkins();
  }, []);

  const handleEdit = (id: string) => {
    router.push(`/editor/${id}`);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this skin?")) return;
    try {
      const res = await fetch(`/api/skins/${id}`, { method: "DELETE" });
      const data = await res.json();
      if (data.success) {
        setSkins((prev) => prev.filter((s) => s.id !== id));
        toast.success("Skin deleted");
      } else {
        throw new Error(data.error);
      }
    } catch {
      toast.error("Failed to delete skin");
    }
  };

  const handleDownload = async (id: string) => {
    const skin = skins.find((s) => s.id === id);
    if (!skin?.image_path) {
      toast.error("No image available for download");
      return;
    }
    const url = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/skins/${skin.image_path}`;
    const link = document.createElement("a");
    link.href = url;
    link.download = `${skin.title || "skin"}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleTogglePublic = async (id: string) => {
    const skin = skins.find((s) => s.id === id);
    if (!skin) return;
    try {
      const res = await fetch(`/api/skins/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ is_public: !skin.is_public }),
      });
      const data = await res.json();
      if (data.success) {
        setSkins((prev) =>
          prev.map((s) =>
            s.id === id ? { ...s, is_public: !s.is_public } : s
          )
        );
        toast.success(
          skin.is_public ? "Skin is now private" : "Skin is now public"
        );
      }
    } catch {
      toast.error("Failed to update skin");
    }
  };

  return (
    <div className="relative min-h-[calc(100vh-5rem)] bg-mesh">
      <div className="mx-auto max-w-7xl px-6 md:px-10 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6"
        >
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-mono uppercase tracking-widest mb-4">
              <FolderOpen className="h-3 w-3" />
              Collection
            </div>
            <h1 className="heading-xl text-4xl md:text-6xl">
              MY <span className="text-primary italic">SKINS.</span>
            </h1>
            <p className="mt-3 text-muted-foreground max-w-md">
              Manage and edit your Minecraft skin collection.
            </p>
          </div>
          <Button onClick={() => router.push("/generate")} variant="glow" className="gap-2 shrink-0">
            <Wand2 className="h-4 w-4" />
            Create New
          </Button>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          {loading ? (
            <div className="flex flex-col items-center justify-center py-32 gap-4">
              <Spinner className="h-8 w-8" />
              <p className="text-sm text-muted-foreground font-mono">Loading skins...</p>
            </div>
          ) : (
            <SkinGrid
              skins={skins}
              showActions
              onEdit={handleEdit}
              onDelete={handleDelete}
              onDownload={handleDownload}
              onTogglePublic={handleTogglePublic}
              emptyMessage="You haven't created any skins yet. Click 'Create New' to get started!"
            />
          )}
        </motion.div>
      </div>
    </div>
  );
}
