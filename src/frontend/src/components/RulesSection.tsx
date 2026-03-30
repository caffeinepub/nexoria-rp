import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CheckCircle } from "lucide-react";
import { motion } from "motion/react";
import type { RuleCategory } from "../backend";

interface RulesSectionProps {
  ruleCategories: RuleCategory[];
}

const FALLBACK_RULES: RuleCategory[] = [
  {
    category: "General Rules",
    rules: [
      "Be respectful to all players and staff",
      "No cheating, hacking, or exploiting",
      "No metagaming — use only in-character knowledge",
      "No powergaming — don't force actions on others",
      "Always follow staff instructions",
    ],
  },
  {
    category: "Roleplay Rules",
    rules: [
      "Stay in character at all times",
      "No random deathmatch (RDM)",
      "No vehicle deathmatch (VDM)",
      "Value your character's life in all situations",
      "No cop baiting or trolling law enforcement",
    ],
  },
];

export default function RulesSection({ ruleCategories }: RulesSectionProps) {
  const categories =
    ruleCategories.length > 0 ? ruleCategories : FALLBACK_RULES;
  const defaultTab = categories[0]?.category ?? "";

  return (
    <section id="rules" className="py-24 bg-card/30 relative overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 80% 50%, oklch(0.55 0.22 255 / 0.06) 0%, transparent 70%)",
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
            Server Rules
          </p>
          <h2 className="font-display font-bold text-4xl md:text-5xl gradient-text mb-4">
            Know the Code
          </h2>
          <p className="text-muted-foreground">
            Follow these rules to keep the city running smoothly.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto"
          data-ocid="rules.panel"
        >
          <Tabs defaultValue={defaultTab}>
            <TabsList className="w-full mb-8 bg-card border border-border h-auto p-1 flex flex-wrap gap-1">
              {categories.map((cat) => (
                <TabsTrigger
                  key={cat.category}
                  value={cat.category}
                  className="flex-1 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-medium tracking-wide"
                  data-ocid="rules.tab"
                >
                  {cat.category}
                </TabsTrigger>
              ))}
            </TabsList>
            {categories.map((cat) => (
              <TabsContent key={cat.category} value={cat.category}>
                <div className="bg-card border border-border rounded-lg p-6 space-y-3">
                  {cat.rules.map((rule) => (
                    <motion.div
                      key={rule}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="flex items-start gap-3"
                    >
                      <CheckCircle className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                      <span className="text-foreground/90">{rule}</span>
                    </motion.div>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </motion.div>
      </div>
    </section>
  );
}
