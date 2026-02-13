"use client";

import { useEffect, useState } from "react";
import { SkinGrid } from "@/components/gallery/skin-grid";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { Search, Globe } from "lucide-react";
import { toast } from "sonner";
import { motion } from "framer-motion";
import type { SkinRecord } from "@/types/skin";

export default function GalleryPage() {
  const [skins, setSkins] = useState<SkinRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const fetchSkins = async (searchTerm?: string) => {
    try {
      const params = new URLSearchParams({ public: "true" });
      if (searchTerm) params.set("search", searchTerm);
      const res = await fetch(`/api/skins?${params}`);
      const data = await res.json();
      if (data.success) {
        setSkins(data.data);
      }
    } catch {
      toast.error("Failed to load gallery");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSkins();
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    fetchSkins(search);
  };

  return (
    <div className="relative min-h-[calc(100vh-5rem)] bg-mesh">
      <div className="mx-auto max-w-7xl px-6 md:px-10 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-mono uppercase tracking-widest mb-4">
            <Globe className="h-3 w-3" />
            Community
          </div>
          <h1 className="heading-xl text-4xl md:text-6xl">
            SKIN <span className="text-accent italic">GALLERY.</span>
          </h1>
          <p className="mt-3 text-muted-foreground max-w-md">
            Browse and discover skins created by the community.
          </p>
        </motion.div>

        {/* Search */}
        <motion.form
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          onSubmit={handleSearch}
          className="mb-10"
        >
          <div className="relative max-w-md group">
            <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name or tag..."
              className="pl-12 h-12 bg-white/5 border-white/10 rounded-2xl focus:ring-primary focus:border-primary/40"
            />
          </div>
        </motion.form>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          {loading ? (
            <div className="flex flex-col items-center justify-center py-32 gap-4">
              <Spinner className="h-8 w-8" />
              <p className="text-sm text-muted-foreground font-mono">Loading gallery...</p>
            </div>
          ) : (
            <SkinGrid
              skins={skins}
              emptyMessage="No public skins found. Be the first to share!"
            />
          )}
        </motion.div>
      </div>
    </div>
  );
}
