import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "motion/react";
import type { StaffMember } from "../backend";

interface StaffSectionProps {
  staffMembers: StaffMember[];
}

const FALLBACK_STAFF: StaffMember[] = [
  { name: "ServerOwner", role: "Owner", avatar: "SO" },
  { name: "AdminAce", role: "Admin", avatar: "AA" },
  { name: "ModMax", role: "Moderator", avatar: "MM" },
];

const roleColors: Record<string, string> = {
  Owner: "bg-primary/20 text-primary border-primary/30",
  Admin: "bg-accent/20 text-accent-foreground border-accent/30",
  Moderator: "bg-muted text-muted-foreground border-border",
};

export default function StaffSection({ staffMembers }: StaffSectionProps) {
  const members = staffMembers.length > 0 ? staffMembers : FALLBACK_STAFF;

  return (
    <section id="staff" className="py-24 bg-card/30 relative overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 80%, oklch(0.52 0.28 300 / 0.06) 0%, transparent 70%)",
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
            Our Team
          </p>
          <h2 className="font-display font-bold text-4xl md:text-5xl gradient-text mb-4">
            Meet the Staff
          </h2>
          <p className="text-muted-foreground">
            The dedicated team keeping Nexoria RP alive and thriving.
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-6">
          {members.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              data-ocid={`staff.item.${i + 1}`}
            >
              <Card className="bg-card border-border card-glow w-52 text-center">
                <CardContent className="p-6 flex flex-col items-center gap-4">
                  <Avatar className="h-20 w-20 border-2 border-primary/30 glow-primary">
                    <AvatarFallback className="bg-primary/20 text-primary font-display font-bold text-xl">
                      {member.avatar || member.name.slice(0, 2).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-display font-semibold text-foreground">
                      {member.name}
                    </p>
                    <Badge
                      variant="outline"
                      className={`mt-2 text-xs font-semibold ${roleColors[member.role] ?? "bg-muted text-muted-foreground border-border"}`}
                    >
                      {member.role}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
