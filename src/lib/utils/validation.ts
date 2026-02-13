import { z } from "zod";

export const skinTitleSchema = z
  .string()
  .min(1, "Title is required")
  .max(50, "Title must be 50 characters or less");

export const textPromptSchema = z
  .string()
  .min(3, "Prompt must be at least 3 characters")
  .max(500, "Prompt must be 500 characters or less");

export const chatMessageSchema = z
  .string()
  .min(1, "Message cannot be empty")
  .max(300, "Message must be 300 characters or less");

export function validateFileUpload(file: File): string | null {
  const maxSize = 5 * 1024 * 1024; // 5MB
  const allowedTypes = ["image/png", "image/jpeg", "image/webp"];

  if (!allowedTypes.includes(file.type)) {
    return "File must be PNG, JPEG, or WebP";
  }
  if (file.size > maxSize) {
    return "File must be less than 5MB";
  }
  return null;
}
