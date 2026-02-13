import type { Metadata } from "next";
import { Toaster } from "sonner";
import "./globals.css";

export const metadata: Metadata = {
  title: "MineSkin AI - Craft Your Identity",
  description:
    "Transform photos into pixel-perfect Minecraft skins using AI. Edit, customize, and download 64x64 skins with our creative studio.",
  keywords: ["minecraft", "skin", "generator", "AI", "pixel art", "creative tool"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased min-h-screen bg-background text-foreground font-body overflow-x-hidden">
        {children}
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: '#1a1a2e',
              border: '1px solid #2a2a40',
              color: '#e8e6f0',
            },
          }}
        />
      </body>
    </html>
  );
}
