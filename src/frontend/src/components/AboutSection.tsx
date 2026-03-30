import { Card, CardContent } from "@/components/ui/card";
import { Car, Shield, Users, Zap } from "lucide-react";
import { motion } from "motion/react";
import type { ServerInfo } from "../backend";

interface AboutSectionProps {
  serverInfo?: ServerInfo;
}

const features = [
  {
    icon: Shield,
    title: "Dedicated Staff",
    description:
      "24/7 moderation ensuring fair and enjoyable gameplay for everyone.",
  },
  {
    icon: Zap,
    title: "Rich Economy",
    description:
      "A dynamic in-game economy with realistic jobs, businesses, and opportunities.",
  },
  {
    icon: Users,
    title: "Thriving Community",
    description:
      "Join thousands of players in crafting unique stories and experiences.",
  },
  {
    icon: Car,
    title: "Custom Vehicles",
    description:
      "Hundreds of custom vehicles from everyday cars to rare exotics.",
  },
];

export default function AboutSection({ serverInfo }: AboutSectionProps) {
  const description =
    serverInfo?.description ??
    "Welcome to Nexoria RP — an immersive FiveM roleplay experience set in a living, breathing city. We offer a rich economy, realistic jobs, custom vehicles, and a passionate community.";

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-10" />
      <div className="relative container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-xs uppercase tracking-[0.4em] text-primary font-semibold mb-3">
            About Us
          </p>
          <h2 className="font-display font-bold text-4xl md:text-5xl gradient-text mb-6">
            Welcome to the City
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
            {description}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Card className="bg-card border-border card-glow h-full">
                <CardContent className="p-6 flex flex-col items-start gap-4">
                  <div className="p-3 rounded-lg bg-primary/10 border border-primary/20">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-display font-semibold text-lg text-foreground">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
