"use client";

import { useChatStore } from "@/stores/chat-store";

export function useChat() {
  const { messages, isLoading, sessionId, addMessage, setIsLoading, clearMessages } =
    useChatStore();

  return {
    messages,
    isLoading,
    sessionId,
    addMessage,
    setIsLoading,
    clearMessages,
  };
}
