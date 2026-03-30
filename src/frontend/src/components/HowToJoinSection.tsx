import { motion } from "motion/react";
import type { Step } from "../backend";

interface HowToJoinSectionProps {
  steps: Step[];
}

const FALLBACK_STEPS: Step[] = [
  {
    stepOrder: BigInt(1),
    description: "Download and install FiveM from fivem.net",
  },
  {
    stepOrder: BigInt(2),
    description: "Join our Discord server for the latest server IP and updates",
  },
  {
    stepOrder: BigInt(3),
    description:
      "Launch FiveM and search for 'Nexoria RP' or use direct connect",
  },
  {
    stepOrder: BigInt(4),
    description: "Read the server rules thoroughly before jumping in",
  },
  {
    stepOrder: BigInt(5),
    description: "Create your character and begin your story in the city!",
  },
];

export default function HowToJoinSection({ steps }: HowToJoinSectionProps) {
  const displaySteps = steps.length > 0 ? steps : FALLBACK_STEPS;

  return (
    <section id="join" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-10" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 20% 50%, oklch(0.52 0.28 300 / 0.07) 0%, transparent 70%)",
        }}
      />
      <div className="relative container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-xs uppercase tracking-[0.4em] text-primary font-semibold mb-3">
            How to Join
          </p>
          <h2 className="font-display font-bold text-4xl md:text-5xl gradient-text mb-4">
            Start Your Journey
          </h2>
          <p className="text-muted-foreground">
            Follow these steps and you'll be roleplaying in minutes.
          </p>
        </motion.div>

        <div className="max-w-2xl mx-auto">
          {displaySteps.map((step, i) => (
            <motion.div
              key={String(step.stepOrder)}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex gap-6 mb-8 last:mb-0 group"
              data-ocid={`join.item.${i + 1}`}
            >
              {/* Step Number + Line */}
              <div className="flex flex-col items-center">
                <div className="flex-shrink-0 w-12 h-12 rounded-full border-2 border-primary bg-primary/10 flex items-center justify-center font-display font-bold text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 glow-primary">
                  {i + 1}
                </div>
                {i < displaySteps.length - 1 && (
                  <div className="w-px flex-1 mt-2 bg-gradient-to-b from-primary/40 to-transparent" />
                )}
              </div>
              {/* Content */}
              <div className="pb-8 pt-2.5">
                <p className="text-foreground font-medium leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
