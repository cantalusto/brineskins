"use client";

import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail, Github, Chrome, ArrowRight, UserCircle } from "lucide-react";
import { toast } from "sonner";
import Link from "next/link";
import { motion } from "framer-motion";
import { useState } from "react";

export default function LoginPage() {
  const { signInWithGoogle, signInWithGitHub, signInWithEmail, signInAnonymously } = useAuth();
  const [email, setEmail] = useState("");
  const [isEmailLoading, setIsEmailLoading] = useState(false);

  const handleGoogle = async () => {
    try {
      await signInWithGoogle();
    } catch {
      toast.error("Failed to sign in with Google");
    }
  };

  const handleGitHub = async () => {
    try {
      await signInWithGitHub();
    } catch {
      toast.error("Failed to sign in with GitHub");
    }
  };

  const handleEmailSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return toast.error("Please enter your email");
    setIsEmailLoading(true);
    try {
      await signInWithEmail(email);
      toast.success("Check your email for the login link!");
    } catch {
      toast.error("Failed to send login link");
    } finally {
      setIsEmailLoading(false);
    }
  };

  const handleGuestSignIn = async () => {
    try {
      await signInAnonymously();
      toast.success("Welcome, Guest!");
    } catch (err) {
      console.error(err);
      toast.error("Guest mode is not enabled or failed");
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center bg-mesh overflow-hidden px-4">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent/10 blur-[120px] rounded-full" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-lg z-10"
      >
        <div className="text-center mb-12">
          <Link href="/" className="inline-flex items-center gap-3 mb-6 group">
            <div className="p-3 bg-white/5 rounded-2xl group-hover:scale-110 transition-transform border border-white/5 backdrop-blur-xl">
              <img src="/logo.png" alt="BrineSkins" className="h-10 w-auto" />
            </div>
            <span className="text-2xl font-display font-bold tracking-tighter uppercase">BrineSkins</span>
          </Link>
          <h1 className="heading-xl text-5xl md:text-7xl mb-4 leading-none">
            CRAFT YOUR <br />
            <span className="text-primary italic">LEGACY.</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-md mx-auto">
            The next generation of Minecraft skin creation, powered by AI.
          </p>
        </div>

        <div className="glass p-8 md:p-10 rounded-[32px] border border-white/5 space-y-8">
          <form onSubmit={handleEmailSignIn} className="space-y-4">
            <div className="relative group">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-12 h-14 bg-white/5 border-white/10 rounded-2xl focus:ring-primary focus:border-primary text-lg"
              />
            </div>
            <Button 
              type="submit" 
              className="w-full h-14 rounded-2xl text-lg font-semibold gap-2 group transition-all hover:gap-4"
              disabled={isEmailLoading}
            >
              {isEmailLoading ? "Sending..." : "Continue with Email"}
              <ArrowRight className="h-5 w-5" />
            </Button>
          </form>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-white/5" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-[#111] px-4 text-muted-foreground tracking-widest">Or continue with</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Button
              variant="outline"
              className="h-14 rounded-2xl border-white/10 bg-white/5 hover:bg-white/10 gap-3"
              onClick={handleGoogle}
            >
              <Chrome className="h-5 w-5" />
              Google
            </Button>
            <Button
              variant="outline"
              className="h-14 rounded-2xl border-white/10 bg-white/5 hover:bg-white/10 gap-3"
              onClick={handleGitHub}
            >
              <Github className="h-5 w-5" />
              GitHub
            </Button>
          </div>

          <Button
            variant="ghost"
            className="w-full h-14 rounded-2xl text-muted-foreground hover:text-white hover:bg-white/5 gap-3"
            onClick={handleGuestSignIn}
          >
            <UserCircle className="h-5 w-5" />
            Try as Guest
          </Button>

          <p className="text-center text-sm text-muted-foreground/60">
            By signing in, you agree to our <Link href="#" className="underline hover:text-white">Terms</Link> and <Link href="#" className="underline hover:text-white">Privacy Policy</Link>.
          </p>
        </div>
      </motion.div>
    </div>
  );
}
