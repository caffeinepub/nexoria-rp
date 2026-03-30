import { Check, Copy, ExternalLink, Users, Wifi } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import type { ServerInfo } from "../backend";

interface ServerInfoBarProps {
  serverInfo?: ServerInfo;
}

export default function ServerInfoBar({ serverInfo }: ServerInfoBarProps) {
  const [copied, setCopied] = useState(false);

  const ip = serverInfo?.ip ?? "cfx.re/join/xmrkem";
  const name = serverInfo?.name ?? "Nexoria RP";
  const discord = serverInfo?.discord ?? "https://discord.gg/yNUaqBfha";

  const copyIp = async () => {
    await navigator.clipboard.writeText(ip);
    setCopied(true);
    toast.success("Server IP copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="relative border-y border-border bg-card/50 backdrop-blur-sm">
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, oklch(0.52 0.28 300 / 0.05) 0%, transparent 50%, oklch(0.55 0.22 255 / 0.05) 100%)",
        }}
      />
      <div className="relative container mx-auto px-4 py-6">
        <div className="flex flex-wrap items-center justify-center md:justify-between gap-6">
          {/* Server Name */}
          <div className="flex items-center gap-3">
            <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
            <span className="font-display font-bold text-lg tracking-wider text-foreground">
              {name}
            </span>
          </div>

          {/* IP with copy */}
          <button
            type="button"
            onClick={copyIp}
            className="flex items-center gap-2 group cursor-pointer"
            data-ocid="server_info.button"
          >
            <Wifi className="h-4 w-4 text-primary" />
            <span className="font-mono text-sm text-muted-foreground group-hover:text-foreground transition-colors">
              {ip}
            </span>
            {copied ? (
              <Check className="h-4 w-4 text-green-400" />
            ) : (
              <Copy className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
            )}
          </button>

          {/* Player Count */}
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-accent" />
            <span className="text-sm text-muted-foreground">
              <span className="text-foreground font-semibold">64</span> / 64
              players online
            </span>
          </div>

          {/* Discord */}
          <a
            href={discord}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
            data-ocid="server_info.link"
          >
            <ExternalLink className="h-4 w-4" />
            Discord
          </a>
        </div>
      </div>
    </section>
  );
}
