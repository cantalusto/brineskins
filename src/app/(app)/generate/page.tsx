"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { PhotoUpload } from "@/components/generation/photo-upload";
import { TextPromptInput } from "@/components/generation/text-prompt-input";
import { StyleSelector } from "@/components/generation/style-selector";
import { GenerationPreview } from "@/components/generation/generation-preview";
import { Camera, Type, Sparkles, Wand2 } from "lucide-react";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";
import type { SkinDescription, StyleType, ModelType } from "@/types/skin";

type Mode = "photo" | "text";

export default function GeneratePage() {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>("text");
  const [prompt, setPrompt] = useState("");
  const [photo, setPhoto] = useState<string | null>(null);
  const [style, setStyle] = useState<StyleType>("pixel-art");
  const [modelType, setModelType] = useState<ModelType>("steve");
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<SkinDescription | null>(null);

  const handleGenerate = async () => {
    if (mode === "text" && prompt.length < 3) {
      toast.error("Prompt must be at least 3 characters");
      return;
    }
    if (mode === "photo" && !photo) {
      toast.error("Please upload a photo first");
      return;
    }

    setIsLoading(true);
    setResult(null);

    try {
      const endpoint =
        mode === "photo" ? "/api/ai/analyze-photo" : "/api/ai/generate-skin";
      const body =
        mode === "photo"
          ? { image: photo, style, model_type: modelType }
          : { prompt, style, model_type: modelType };

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data = await res.json();

      if (!data.success) {
        throw new Error(data.error || "Generation failed");
      }

      setResult(data.data);
      toast.success("Skin generated successfully!");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to generate skin");
    } finally {
      setIsLoading(false);
    }
  };

  const handleEdit = async () => {
    if (!result) return;

    try {
      const res = await fetch("/api/skins", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: "New Skin",
          model_type: modelType,
          skin_data: result,
          source_type: mode,
        }),
      });

      const data = await res.json();
      if (data.success && data.data?.id) {
        router.push(`/editor/${data.data.id}`);
      } else {
        router.push("/editor/new");
      }
    } catch {
      router.push("/editor/new");
    }
  };

  return (
    <div className="relative min-h-[calc(100-5rem)] bg-mesh pt-12 pb-24">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-mono uppercase tracking-widest mb-4">
            <Wand2 className="h-3 w-3" />
            AI Generator
          </div>
          <h1 className="heading-xl text-5xl md:text-7xl">
            CRAFT YOUR <br />
            <span className="text-primary italic">SKIN.</span>
          </h1>
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Input Section */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="space-y-8"
          >
            {/* Mode Toggle */}
            <div className="flex gap-2 glass p-1.5 rounded-2xl border-white/5 max-w-md">
              <button
                onClick={() => setMode("text")}
                className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold transition-all ${
                  mode === "text"
                    ? "bg-primary text-black shadow-lg"
                    : "text-white/60 hover:text-white hover:bg-white/5"
                }`}
              >
                <Type className="h-4 w-4" />
                Text Prompt
              </button>
              <button
                onClick={() => setMode("photo")}
                className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold transition-all ${
                  mode === "photo"
                    ? "bg-primary text-black shadow-lg"
                    : "text-white/60 hover:text-white hover:bg-white/5"
                }`}
              >
                <Camera className="h-4 w-4" />
                Photo Upload
              </button>
            </div>

            {/* Input Card */}
            <div className="glass p-8 rounded-[32px] border-white/5 space-y-6">
              <h3 className="text-xl font-bold font-display">
                {mode === "text" ? "What are we building?" : "Reference Photo"}
              </h3>
              
              <AnimatePresence mode="wait">
                <motion.div
                  key={mode}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  {mode === "text" ? (
                    <TextPromptInput
                      value={prompt}
                      onChange={setPrompt}
                      disabled={isLoading}
                    />
                  ) : (
                    <PhotoUpload
                      onPhotoSelected={setPhoto}
                      disabled={isLoading}
                    />
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Options Card */}
            <div className="glass p-8 rounded-[32px] border-white/5 space-y-6">
              <h3 className="text-xl font-bold font-display">Refine Details</h3>
              <StyleSelector
                style={style}
                onStyleChange={setStyle}
                modelType={modelType}
                onModelTypeChange={setModelType}
              />
            </div>

            <Button
              onClick={handleGenerate}
              disabled={isLoading || (mode === "text" ? prompt.length < 3 : !photo)}
              className="w-full h-16 rounded-2xl text-lg font-black tracking-tight gap-3 shadow-[0_0_40px_-10px_rgba(176,102,255,0.4)]"
              variant="glow"
            >
              <Sparkles className="h-6 w-6" />
              {isLoading ? "CRAFTING..." : "CRAFT SKIN"}
            </Button>
          </motion.div>

          {/* Preview Section */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <GenerationPreview
              skinDescription={result}
              isLoading={isLoading}
              onEdit={handleEdit}
              onRegenerate={handleGenerate}
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
