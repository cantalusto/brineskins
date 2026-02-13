"use client";

import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { MessageSquare, ArrowRight, Globe, Cpu, MousePointer2 } from "lucide-react";
import { motion, useScroll, useTransform, useSpring, type Variants } from "framer-motion";
import { useRef, useEffect, useState } from "react";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col relative bg-mesh">
      <Header />

      <main className="flex-1">
        <HeroSection />
        <FeaturesSection />
        <WorkflowSection />
        <ChatSection />
        <CTASection />
      </main>

      <Footer />
    </div>
  );
}

/* ─── HERO ──────────────────────────────────────── */

function HeroSection() {
  const containerRef = useRef(null);
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-[0.6] scale-105 object-[70%_50%]"
        >
          <source src="/herobackground.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-transparent opacity-80" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-transparent to-background/40" />
      </div>

      {/* Background Animated Elements */}
      <div className="absolute inset-0 pointer-events-none z-[5]">
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-[-10%] right-[-10%] w-[60%] h-[60%] bg-primary/10 blur-[120px] rounded-full" 
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 md:px-10 z-10 w-full">
        <div className="text-left max-w-3xl">
          <motion.h1 
            style={{ y: y1, opacity }}
            initial={{ opacity: 0, scale: 0.9, x: -30 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="mb-8 heading-xl text-7xl sm:text-9xl lg:text-[10rem] tracking-tight text-white leading-[0.85]"
          >
            CRAFT <br />
            <span className="text-primary italic">PIXELS.</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-12 text-lg sm:text-xl text-muted-foreground max-w-xl leading-relaxed"
          >
            Harness the power of AI to generate high-fidelity Minecraft skins. 
            From photos to prompts, create your ultimate identity in seconds.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-start gap-6"
          >
            <Link href="/generate">
              <Button size="lg" variant="default" className="gap-3 group">
                START CREATING
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-2" />
              </Button>
            </Link>
            <Link href="/gallery">
              <Button size="lg" variant="outline" className="px-12">
                VIEW GALLERY
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Hero Visual */}
      <motion.div 
        style={{ y: y1 }}
        className="absolute bottom-[-10%] left-1/2 -translate-x-1/2 w-full max-w-5xl opacity-20 pointer-events-none"
      >
        <div className="aspect-[2/1] bg-gradient-to-t from-primary/20 to-transparent blur-[100px] rounded-full" />
      </motion.div>
    </section>
  );
}

/* ─── FEATURES ──────────────────────────────────── */

function FeaturesSection() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const } }
  };

  return (
    <section className="relative py-32 border-t border-white/5">
      <div className="mx-auto max-w-7xl px-5">
        <div className="mb-24">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-xs font-mono text-primary uppercase tracking-[0.3em]"
          >
            Core Capabilities
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="mt-4 heading-xl text-5xl sm:text-7xl"
          >
            ENGINEERED <br />
            FOR <span className="text-muted-foreground">PRECISION.</span>
          </motion.h2>
        </div>

        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          <FeatureCard
            variants={item}
            icon={<Cpu className="h-6 w-6" />}
            title="Neural Generation"
            description="State-of-the-art AI models specifically trained on Minecraft skin textures."
          />
          <FeatureCard
            variants={item}
            icon={<Globe className="h-6 w-6" />}
            title="Universal Compatibility"
            description="Export standard 64x64 PNGs compatible with all Minecraft editions."
          />
          <FeatureCard
            variants={item}
            icon={<MousePointer2 className="h-6 w-6" />}
            title="Interactive Editor"
            description="A high-performance pixel editor built for creators who demand control."
          />
          <FeatureCard
            variants={item}
            icon={<MessageSquare className="h-6 w-6" />}
            title="Semantic Refinement"
            description="Refine your creations through natural language conversation."
          />
        </motion.div>
      </div>
    </section>
  );
}

function FeatureCard({ icon, title, description, variants }: { icon: React.ReactNode; title: string; description: string; variants: Variants }) {
  return (
    <motion.div
      variants={variants}
      whileHover={{ y: -8, transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] } }}
      className="group relative p-8 rounded-[32px] bg-white/[0.03] border border-white/[0.06] hover:border-primary/30 transition-all duration-500 overflow-hidden"
    >
      {/* Hover glow backdrop */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none">
        <div className="absolute -top-24 -left-24 w-48 h-48 bg-primary/15 blur-[80px] rounded-full" />
      </div>

      {/* Animated border shimmer on hover */}
      <div className="absolute inset-0 rounded-[32px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
        <div className="absolute inset-[-1px] rounded-[32px] bg-gradient-to-br from-primary/20 via-transparent to-accent/10" style={{ mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)', maskComposite: 'exclude', WebkitMaskComposite: 'xor', padding: '1px' }} />
      </div>

      <div className="relative z-10">
        <div className="mb-6 p-4 rounded-2xl bg-primary/10 border border-primary/20 w-fit text-primary group-hover:shadow-[0_0_30px_-5px_rgba(176,102,255,0.4)] group-hover:bg-primary/15 transition-all duration-500">
          {icon}
        </div>
        <h3 className="mb-3 text-2xl font-display font-bold group-hover:text-primary transition-colors duration-300">{title}</h3>
        <p className="text-muted-foreground leading-relaxed">{description}</p>
      </div>
    </motion.div>
  );
}

/* ─── WORKFLOW ──────────────────────────────────── */

function WorkflowSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentFrame, setCurrentFrame] = useState(0);
  const totalFrames = 192;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const unsubscribe = smoothProgress.on("change", (latest) => {
      const frameIndex = Math.min(
        totalFrames - 1,
        Math.floor(latest * totalFrames)
      );
      setCurrentFrame(frameIndex);
    });
    return () => unsubscribe();
  }, [smoothProgress]);

  const frames = [
    "frame_000_delay-0.042s.jpg", "frame_001_delay-0.041s.jpg", "frame_002_delay-0.042s.jpg", "frame_003_delay-0.042s.jpg", "frame_004_delay-0.041s.jpg", "frame_005_delay-0.042s.jpg", "frame_006_delay-0.042s.jpg", "frame_007_delay-0.041s.jpg", "frame_008_delay-0.042s.jpg", "frame_009_delay-0.042s.jpg",
    "frame_010_delay-0.041s.jpg", "frame_011_delay-0.042s.jpg", "frame_012_delay-0.042s.jpg", "frame_013_delay-0.041s.jpg", "frame_014_delay-0.042s.jpg", "frame_015_delay-0.042s.jpg", "frame_016_delay-0.041s.jpg", "frame_017_delay-0.042s.jpg", "frame_018_delay-0.042s.jpg", "frame_019_delay-0.041s.jpg",
    "frame_020_delay-0.042s.jpg", "frame_021_delay-0.042s.jpg", "frame_022_delay-0.041s.jpg", "frame_023_delay-0.042s.jpg", "frame_024_delay-0.042s.jpg", "frame_025_delay-0.041s.jpg", "frame_026_delay-0.042s.jpg", "frame_027_delay-0.042s.jpg", "frame_028_delay-0.041s.jpg", "frame_029_delay-0.042s.jpg",
    "frame_030_delay-0.042s.jpg", "frame_031_delay-0.041s.jpg", "frame_032_delay-0.042s.jpg", "frame_033_delay-0.042s.jpg", "frame_034_delay-0.041s.jpg", "frame_035_delay-0.042s.jpg", "frame_036_delay-0.042s.jpg", "frame_037_delay-0.041s.jpg", "frame_038_delay-0.042s.jpg", "frame_039_delay-0.042s.jpg",
    "frame_040_delay-0.041s.jpg", "frame_041_delay-0.042s.jpg", "frame_042_delay-0.042s.jpg", "frame_043_delay-0.041s.jpg", "frame_044_delay-0.042s.jpg", "frame_045_delay-0.042s.jpg", "frame_046_delay-0.041s.jpg", "frame_047_delay-0.042s.jpg", "frame_048_delay-0.042s.jpg", "frame_049_delay-0.041s.jpg",
    "frame_050_delay-0.042s.jpg", "frame_051_delay-0.042s.jpg", "frame_052_delay-0.041s.jpg", "frame_053_delay-0.042s.jpg", "frame_054_delay-0.042s.jpg", "frame_055_delay-0.041s.jpg", "frame_056_delay-0.042s.jpg", "frame_057_delay-0.042s.jpg", "frame_058_delay-0.041s.jpg", "frame_059_delay-0.042s.jpg",
    "frame_060_delay-0.042s.jpg", "frame_061_delay-0.041s.jpg", "frame_062_delay-0.042s.jpg", "frame_063_delay-0.042s.jpg", "frame_064_delay-0.041s.jpg", "frame_065_delay-0.042s.jpg", "frame_066_delay-0.042s.jpg", "frame_067_delay-0.041s.jpg", "frame_068_delay-0.042s.jpg", "frame_069_delay-0.042s.jpg",
    "frame_070_delay-0.041s.jpg", "frame_071_delay-0.042s.jpg", "frame_072_delay-0.042s.jpg", "frame_073_delay-0.041s.jpg", "frame_074_delay-0.042s.jpg", "frame_075_delay-0.042s.jpg", "frame_076_delay-0.041s.jpg", "frame_077_delay-0.042s.jpg", "frame_078_delay-0.042s.jpg", "frame_079_delay-0.041s.jpg",
    "frame_080_delay-0.042s.jpg", "frame_081_delay-0.042s.jpg", "frame_082_delay-0.041s.jpg", "frame_083_delay-0.042s.jpg", "frame_084_delay-0.042s.jpg", "frame_085_delay-0.041s.jpg", "frame_086_delay-0.042s.jpg", "frame_087_delay-0.042s.jpg", "frame_088_delay-0.041s.jpg", "frame_089_delay-0.042s.jpg",
    "frame_090_delay-0.042s.jpg", "frame_091_delay-0.041s.jpg", "frame_092_delay-0.042s.jpg", "frame_093_delay-0.042s.jpg", "frame_094_delay-0.041s.jpg", "frame_095_delay-0.042s.jpg", "frame_096_delay-0.042s.jpg", "frame_097_delay-0.041s.jpg", "frame_098_delay-0.042s.jpg", "frame_099_delay-0.042s.jpg",
    "frame_100_delay-0.041s.jpg", "frame_101_delay-0.042s.jpg", "frame_102_delay-0.042s.jpg", "frame_103_delay-0.041s.jpg", "frame_104_delay-0.042s.jpg", "frame_105_delay-0.042s.jpg", "frame_106_delay-0.041s.jpg", "frame_107_delay-0.042s.jpg", "frame_108_delay-0.042s.jpg", "frame_109_delay-0.041s.jpg",
    "frame_110_delay-0.042s.jpg", "frame_111_delay-0.042s.jpg", "frame_112_delay-0.041s.jpg", "frame_113_delay-0.042s.jpg", "frame_114_delay-0.042s.jpg", "frame_115_delay-0.041s.jpg", "frame_116_delay-0.042s.jpg", "frame_117_delay-0.042s.jpg", "frame_118_delay-0.041s.jpg", "frame_119_delay-0.042s.jpg",
    "frame_120_delay-0.042s.jpg", "frame_121_delay-0.041s.jpg", "frame_122_delay-0.042s.jpg", "frame_123_delay-0.042s.jpg", "frame_124_delay-0.041s.jpg", "frame_125_delay-0.042s.jpg", "frame_126_delay-0.042s.jpg", "frame_127_delay-0.041s.jpg", "frame_128_delay-0.042s.jpg", "frame_129_delay-0.042s.jpg",
    "frame_130_delay-0.041s.jpg", "frame_131_delay-0.042s.jpg", "frame_132_delay-0.042s.jpg", "frame_133_delay-0.041s.jpg", "frame_134_delay-0.042s.jpg", "frame_135_delay-0.042s.jpg", "frame_136_delay-0.041s.jpg", "frame_137_delay-0.042s.jpg", "frame_138_delay-0.042s.jpg", "frame_139_delay-0.041s.jpg",
    "frame_140_delay-0.042s.jpg", "frame_141_delay-0.042s.jpg", "frame_142_delay-0.041s.jpg", "frame_143_delay-0.042s.jpg", "frame_144_delay-0.042s.jpg", "frame_145_delay-0.041s.jpg", "frame_146_delay-0.042s.jpg", "frame_147_delay-0.042s.jpg", "frame_148_delay-0.041s.jpg", "frame_149_delay-0.042s.jpg",
    "frame_150_delay-0.042s.jpg", "frame_151_delay-0.041s.jpg", "frame_152_delay-0.042s.jpg", "frame_153_delay-0.042s.jpg", "frame_154_delay-0.041s.jpg", "frame_155_delay-0.042s.jpg", "frame_156_delay-0.042s.jpg", "frame_157_delay-0.041s.jpg", "frame_158_delay-0.042s.jpg", "frame_159_delay-0.042s.jpg",
    "frame_160_delay-0.041s.jpg", "frame_161_delay-0.042s.jpg", "frame_162_delay-0.042s.jpg", "frame_163_delay-0.041s.jpg", "frame_164_delay-0.042s.jpg", "frame_165_delay-0.042s.jpg", "frame_166_delay-0.041s.jpg", "frame_167_delay-0.042s.jpg", "frame_168_delay-0.042s.jpg", "frame_169_delay-0.041s.jpg",
    "frame_170_delay-0.042s.jpg", "frame_171_delay-0.042s.jpg", "frame_172_delay-0.041s.jpg", "frame_173_delay-0.042s.jpg", "frame_174_delay-0.042s.jpg", "frame_175_delay-0.041s.jpg", "frame_176_delay-0.042s.jpg", "frame_177_delay-0.042s.jpg", "frame_178_delay-0.041s.jpg", "frame_179_delay-0.042s.jpg",
    "frame_180_delay-0.042s.jpg", "frame_181_delay-0.041s.jpg", "frame_182_delay-0.042s.jpg", "frame_183_delay-0.042s.jpg", "frame_184_delay-0.041s.jpg", "frame_185_delay-0.042s.jpg", "frame_186_delay-0.042s.jpg", "frame_187_delay-0.041s.jpg", "frame_188_delay-0.042s.jpg", "frame_189_delay-0.042s.jpg",
    "frame_190_delay-0.041s.jpg", "frame_191_delay-0.042s.jpg"
  ];

  return (
    <section ref={containerRef} className="relative h-[400vh] bg-[#05050a] overflow-visible">
      {/* Sticky Image Background */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(176,102,255,0.08)_0%,transparent_70%)] pointer-events-none z-10" />
        
        <img
          src={`/animationjpg/${frames[currentFrame]}`}
          alt="Neural Reconstruction"
          className="w-full h-full object-cover opacity-40 transition-opacity duration-500 scale-105"
        />
        
        {/* Atmosphere Overlays */}
        <div className="absolute inset-0 bg-[radial-gradient(circle,transparent_20%,rgba(0,0,0,0.9)_100%)] pointer-events-none z-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#05050a] via-transparent to-[#05050a] opacity-90 z-10" />
        
        {/* Processing Indicator */}
        <div className="absolute bottom-12 right-12 z-20 hidden md:block">
          <div className="flex flex-col items-end gap-2">
            <div className="text-primary font-mono text-xs uppercase tracking-[0.3em] mb-1">Neural Sequence</div>
            <div className="h-1 w-48 bg-white/5 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-primary" 
                style={{ width: `${(currentFrame / (totalFrames - 1)) * 100}%` }}
              />
            </div>
            <div className="text-white/40 font-mono text-[10px]">FRAME_{currentFrame.toString().padStart(3, '0')}</div>
          </div>
        </div>
      </div>

      {/* Scrolling Content Overlay */}
      <div className="relative z-20 mt-[-100vh]">
        {/* Hero Step */}
        <div className="h-screen flex items-center justify-center px-6">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl"
          >
            <span className="text-xs font-mono text-primary uppercase tracking-[0.4em] mb-6 block">The Neural Process</span>
            <h2 className="heading-xl text-6xl md:text-8xl mb-8">
              FROM IDEA <br />
              TO <span className="text-primary italic">REALITY.</span>
            </h2>
          </motion.div>
        </div>

        {/* Workflow Steps */}
        <div className="max-w-7xl mx-auto px-6 space-y-[50vh] pb-[50vh]">
          <div className="flex justify-start">
            <ScrollStep 
              number="01" 
              title="Input Analysis" 
              text="Our engine decomposes your photo or description into raw pixel semantic data." 
            />
          </div>
          <div className="flex justify-end text-right">
            <ScrollStep 
              number="02" 
              title="Neural Synthesis" 
              text="Generative models reconstruct the 64x64 texture map with high-fidelity shading." 
            />
          </div>
          <div className="flex justify-start">
            <ScrollStep 
              number="03" 
              title="Final Refinement" 
              text="Advanced filters apply the 'Enderman Night' aesthetic for a perfect in-game look." 
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function ScrollStep({ number, title, text }: { number: string; title: string; text: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ margin: "-20%" }}
      className="max-w-md p-10 glass rounded-[40px] border-white/5 backdrop-blur-3xl"
    >
      <span className="text-5xl font-display font-black text-primary/20 mb-4 block">{number}</span>
      <h4 className="text-3xl font-bold mb-4">{title}</h4>
      <p className="text-muted-foreground text-lg leading-relaxed">{text}</p>
    </motion.div>
  );
}

/* ─── CHAT SECTION ──────────────────────────────── */

function ChatSection() {
  const chatContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.3, delayChildren: 0.2 }
    }
  };

  const chatBubble = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const } }
  };

  return (
    <section className="relative py-32">
      <div className="mx-auto max-w-7xl px-5 text-center">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          <span className="text-xs font-mono text-accent uppercase tracking-[0.3em]">AI Integration</span>
          <h2 className="mt-4 heading-xl text-5xl sm:text-7xl mb-12">
            CONVERSE WITH <br />
            <span className="text-accent">CREATIVITY.</span>
          </h2>
          <div className="relative glass p-8 rounded-[40px] text-left border border-white/10 shadow-2xl overflow-hidden">
            {/* Subtle glow behind chat */}
            <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-[80%] h-40 bg-accent/10 blur-[80px] rounded-full pointer-events-none" />

            <motion.div
              variants={chatContainer}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-10%" }}
              className="relative z-10 flex gap-4"
            >
              <div className="h-10 w-10 shrink-0 rounded-full bg-accent/20 flex items-center justify-center border border-accent/10">
                <MessageSquare className="h-5 w-5 text-accent" />
              </div>
              <div className="flex-1 space-y-4">
                <motion.div variants={chatBubble} className="p-4 rounded-2xl rounded-tl-none bg-white/5 border border-white/10 max-w-[85%]">
                  <p className="text-muted-foreground italic">&quot;Change the armor to netherite and add a purple glow...&quot;</p>
                </motion.div>

                {/* Typing indicator */}
                <motion.div variants={chatBubble} className="flex gap-1.5 ml-auto max-w-[85%] px-4 py-3">
                  <span className="w-2 h-2 bg-accent/40 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-2 h-2 bg-accent/40 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-2 h-2 bg-accent/40 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </motion.div>

                <motion.div variants={chatBubble} className="p-4 rounded-2xl rounded-tr-none bg-accent/10 border border-accent/20 ml-auto max-w-[85%] shadow-[0_0_30px_-10px_rgba(240,171,252,0.2)]">
                  <p className="text-accent font-medium">Understood. Applying netherite textures with enchanted purple highlights.</p>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── CTA ───────────────────────────────────────── */

function CTASection() {
  return (
    <section className="relative py-40 overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0 bg-primary/[0.03] -skew-y-3 translate-y-20" />
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 blur-[160px] rounded-full animate-glow-pulse" />
      </div>

      <div className="relative mx-auto max-w-4xl px-5 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-12"
        >
          <h2 className="heading-xl text-6xl sm:text-8xl">
            UNLEASH <br />
            <span className="text-primary italic glow-text">ORIGINALITY.</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-md mx-auto">
            Join thousands of creators pushing the boundaries of Minecraft identity.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link href="/generate">
              <Button size="lg" variant="glow" className="h-16 px-12 text-lg rounded-2xl gap-3 group">
                CRAFT NOW
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-2" />
              </Button>
            </Link>
            <Link href="/login">
              <Button size="lg" variant="outline" className="h-16 px-12 text-lg rounded-2xl">
                JOIN COMMUNITY
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}


