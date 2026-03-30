import { Button } from "@/components/ui/button";
import { ChevronDown, ExternalLink } from "lucide-react";
import { motion } from "motion/react";
import type { ServerInfo } from "../backend";

interface HeroSectionProps {
  serverInfo?: ServerInfo;
}

export default function HeroSection({ serverInfo }: HeroSectionProps) {
  const discordUrl = serverInfo?.discord ?? "https://discord.gg/yNUaqBfha";

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background Video */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        poster="/assets/generated/hero-nexoria-city.dim_1920x1080.jpg"
      >
        <source
          src="/assets/fivem_loadingscreen_3_480p-019d3fc0-a063-778a-a463-b056bd03ccb2.mp4"
          type="video/mp4"
        />
      </video>
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-background/70" />
      {/* Grid overlay */}
      <div className="absolute inset-0 grid-bg opacity-30" />
      {/* Radial glow */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 40%, oklch(0.52 0.28 300 / 0.12) 0%, transparent 70%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <p className="text-sm uppercase tracking-[0.4em] text-primary font-semibold mb-4 glow-text-primary">
            FiveM Roleplay Server
          </p>
          <h1 className="font-display font-bold text-6xl md:text-8xl lg:text-9xl tracking-tight mb-6">
            <span className="gradient-text glow-text-primary">NEXORIA</span>
            <br />
            <span className="text-foreground/90">RP</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground font-light max-w-2xl mx-auto mb-10 tracking-wide">
            Your Story.{" "}
            <span className="text-accent-foreground">Your City.</span> Your
            Rules.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Button
            size="lg"
            className="bg-primary text-primary-foreground glow-primary hover:opacity-90 font-bold tracking-widest text-base px-10 py-6 uppercase"
            asChild
            data-ocid="hero.primary_button"
          >
            <a href="#join">Join Now</a>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-accent text-accent-foreground hover:bg-accent/10 font-bold tracking-widest text-base px-10 py-6 uppercase glow-accent"
            asChild
            data-ocid="hero.secondary_button"
          >
            <a href={discordUrl} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="mr-2 h-5 w-5" />
              Join Discord
            </a>
          </Button>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce"
        >
          <ChevronDown className="h-6 w-6 text-muted-foreground" />
        </motion.div>
      </div>
    </section>
  );
}
