export interface ChatMessage {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  timestamp: string;
  modification?: SkinModification;
}

export interface SkinModification {
  type: "recolor" | "change_pattern" | "change_style" | "add_accessory" | "remove_accessory" | "change_hair" | "full_redesign";
  target?: string;
  description: string;
  changes: Record<string, unknown>;
}

export interface ChatSession {
  id: string;
  skin_id: string;
  user_id: string;
  messages: ChatMessage[];
  created_at: string;
  updated_at: string;
}
