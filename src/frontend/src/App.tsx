import { Toaster } from "@/components/ui/sonner";
import { useEffect, useRef } from "react";
import AboutSection from "./components/AboutSection";
import AdminPanel from "./components/AdminPanel";
import Footer from "./components/Footer";
import HeroSection from "./components/HeroSection";
import HowToJoinSection from "./components/HowToJoinSection";
import MusicPlayer from "./components/MusicPlayer";
import Navbar from "./components/Navbar";
import RulesSection from "./components/RulesSection";
import ServerInfoBar from "./components/ServerInfoBar";
import StaffSection from "./components/StaffSection";
import { useActor } from "./hooks/useActor";
import {
  useAddRuleCategory,
  useAddStaffMember,
  useAddStep,
  useRuleCategories,
  useServerInfo,
  useStaffMembers,
  useSteps,
  useUpdateServerInfo,
} from "./hooks/useQueries";

const SEED_SERVER_INFO = {
  name: "Nexoria RP",
  ip: "cfx.re/join/xmrkem",
  description:
    "Welcome to Nexoria RP — an immersive FiveM roleplay experience set in a living, breathing city. We offer a rich economy, realistic jobs, custom vehicles, and a passionate community.",
  discord: "https://discord.gg/yNUaqBfha",
};

const SEED_RULES = [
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

const SEED_STAFF = [
  { name: "ServerOwner", role: "Owner", avatar: "SO" },
  { name: "AdminAce", role: "Admin", avatar: "AA" },
  { name: "ModMax", role: "Moderator", avatar: "MM" },
];

const SEED_STEPS = [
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

export default function App() {
  const { actor } = useActor();
  const seededRef = useRef(false);

  const serverInfoQuery = useServerInfo();
  const ruleCategoriesQuery = useRuleCategories();
  const staffMembersQuery = useStaffMembers();
  const stepsQuery = useSteps();

  const updateServerInfo = useUpdateServerInfo();
  const addRuleCategory = useAddRuleCategory();
  const addStaffMember = useAddStaffMember();
  const addStep = useAddStep();

  useEffect(() => {
    if (!actor || seededRef.current) return;
    const allLoaded =
      serverInfoQuery.data !== undefined &&
      ruleCategoriesQuery.data !== undefined &&
      staffMembersQuery.data !== undefined &&
      stepsQuery.data !== undefined;
    if (!allLoaded) return;

    seededRef.current = true;

    const seeds: Promise<void>[] = [];

    if (serverInfoQuery.data.length === 0) {
      seeds.push(
        updateServerInfo.mutateAsync(SEED_SERVER_INFO).catch(() => {}),
      );
    }

    if (ruleCategoriesQuery.data.length === 0) {
      for (const r of SEED_RULES) {
        seeds.push(addRuleCategory.mutateAsync(r).catch(() => {}));
      }
    }

    if (staffMembersQuery.data.length === 0) {
      for (const s of SEED_STAFF) {
        seeds.push(addStaffMember.mutateAsync(s).catch(() => {}));
      }
    }

    if (stepsQuery.data.length === 0) {
      for (const s of SEED_STEPS) {
        seeds.push(addStep.mutateAsync(s).catch(() => {}));
      }
    }
  }, [
    actor,
    serverInfoQuery.data,
    ruleCategoriesQuery.data,
    staffMembersQuery.data,
    stepsQuery.data,
    updateServerInfo,
    addRuleCategory,
    addStaffMember,
    addStep,
  ]);

  return (
    <div className="min-h-screen bg-background text-foreground font-body">
      <Navbar />
      <main>
        <HeroSection serverInfo={serverInfoQuery.data?.[0]} />
        <ServerInfoBar serverInfo={serverInfoQuery.data?.[0]} />
        <AboutSection serverInfo={serverInfoQuery.data?.[0]} />
        <RulesSection ruleCategories={ruleCategoriesQuery.data ?? []} />
        <HowToJoinSection steps={stepsQuery.data ?? []} />
        <StaffSection staffMembers={staffMembersQuery.data ?? []} />
      </main>
      <Footer serverInfo={serverInfoQuery.data?.[0]} />
      <AdminPanel />
      <MusicPlayer />
      <Toaster />
    </div>
  );
}
