export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
}

export interface GenerateSkinRequest {
  prompt: string;
  style: "pixel-art" | "cartoon" | "realistic";
  model_type: "steve" | "alex";
}

export interface AnalyzePhotoRequest {
  image: string; // base64
  style: "pixel-art" | "cartoon" | "realistic";
  model_type: "steve" | "alex";
}

export interface ChatModifyRequest {
  message: string;
  skin_description: Record<string, unknown>;
  history: Array<{ role: string; content: string }>;
}
