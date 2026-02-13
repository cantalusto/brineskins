"use client";

import { useRef, useEffect } from "react";
import { useChatStore } from "@/stores/chat-store";
import { useSkinStore } from "@/stores/skin-store";
import { useEditorStore } from "@/stores/editor-store";
import { ChatMessage } from "./chat-message";
import { ChatInput } from "./chat-input";
import { applySkinModification } from "@/lib/skin-engine/skin-modifier";
import { buildSkin, skinToDataUrl } from "@/lib/skin-engine/skin-builder";
import { MessageSquare } from "lucide-react";
import { toast } from "sonner";
import type { ChatMessage as ChatMessageType, SkinModification } from "@/types/chat";

export function ChatPanel() {
  const { messages, isLoading, addMessage, setIsLoading } = useChatStore();
  const { skinDescription, setSkinDescription, setSkinDataUrl } = useSkinStore();
  const { setCurrentImageData } = useEditorStore();
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (content: string) => {
    if (!skinDescription) {
      toast.error("No skin loaded to modify");
      return;
    }

    const userMsg: ChatMessageType = {
      id: crypto.randomUUID(),
      role: "user",
      content,
      timestamp: new Date().toISOString(),
    };
    addMessage(userMsg);
    setIsLoading(true);

    try {
      const res = await fetch("/api/ai/chat-modify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: content,
          skin_description: skinDescription,
          history: messages.slice(-10).map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      const data = await res.json();

      if (!data.success) {
        throw new Error(data.error || "Failed to get response");
      }

      const response = data.data as {
        message: string;
        modification?: SkinModification;
      };

      const aiMsg: ChatMessageType = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: response.message,
        timestamp: new Date().toISOString(),
        modification: response.modification,
      };
      addMessage(aiMsg);

      // Apply modification if present
      if (response.modification) {
        const newDescription = applySkinModification(
          skinDescription,
          response.modification
        );
        setSkinDescription(newDescription);

        // Rebuild skin
        const imageData = buildSkin(newDescription);
        const dataUrl = skinToDataUrl(imageData);
        setSkinDataUrl(dataUrl);
        setCurrentImageData(imageData);

        toast.success("Skin updated!");
      }
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to process message"
      );
      const errorMsg: ChatMessageType = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: "Sorry, I encountered an error. Please try again.",
        timestamp: new Date().toISOString(),
      };
      addMessage(errorMsg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex h-full flex-col rounded-lg border border-border bg-white">
      <div className="flex items-center gap-2 border-b border-border px-4 py-3">
        <MessageSquare className="h-4 w-4 text-primary" />
        <span className="text-sm font-medium">AI Assistant</span>
      </div>

      <div
        ref={scrollRef}
        className="flex-1 space-y-4 overflow-y-auto p-4 custom-scrollbar"
      >
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center gap-2 py-8 text-center">
            <MessageSquare className="h-8 w-8 text-muted-foreground/50" />
            <p className="text-sm text-muted-foreground">
              Ask the AI to modify your skin
            </p>
            <div className="space-y-1 text-xs text-muted-foreground">
              <p>&quot;Make the shirt blue&quot;</p>
              <p>&quot;Change hair to blonde&quot;</p>
              <p>&quot;Add stripes to the pants&quot;</p>
            </div>
          </div>
        )}
        {messages.map((msg) => (
          <ChatMessage key={msg.id} message={msg} />
        ))}
        {isLoading && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <div className="flex gap-1">
              <span className="h-2 w-2 animate-bounce rounded-full bg-primary [animation-delay:0ms]" />
              <span className="h-2 w-2 animate-bounce rounded-full bg-primary [animation-delay:150ms]" />
              <span className="h-2 w-2 animate-bounce rounded-full bg-primary [animation-delay:300ms]" />
            </div>
            Thinking...
          </div>
        )}
      </div>

      <div className="border-t border-border p-4">
        <ChatInput onSend={handleSend} disabled={isLoading} />
      </div>
    </div>
  );
}
