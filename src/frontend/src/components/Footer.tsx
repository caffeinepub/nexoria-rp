import { ExternalLink } from "lucide-react";
import type { ServerInfo } from "../backend";

interface FooterProps {
  serverInfo?: ServerInfo;
}

export default function Footer({ serverInfo }: FooterProps) {
  const name = serverInfo?.name ?? "Nexoria RP";
  const discord = serverInfo?.discord ?? "https://discord.gg/yNUaqBfha";
  const year = new Date().getFullYear();
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`;

  return (
    <footer className="border-t border-border bg-card/50 py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="text-center md:text-left">
            <p className="font-display font-bold text-xl gradient-text tracking-widest">
              NEXORIA RP
            </p>
            <p className="text-muted-foreground text-sm mt-1">
              {name} — FiveM Roleplay Server
            </p>
          </div>

          {/* Links */}
          <nav className="flex items-center gap-6">
            {[
              { label: "About", href: "#about" },
              { label: "Rules", href: "#rules" },
              { label: "Join", href: "#join" },
              { label: "Staff", href: "#staff" },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
                data-ocid="footer.link"
              >
                {link.label}
              </a>
            ))}
            <a
              href={discord}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition-colors"
              data-ocid="footer.link"
            >
              Discord <ExternalLink className="h-3 w-3" />
            </a>
          </nav>
        </div>

        <div className="mt-8 pt-6 border-t border-border text-center text-sm text-muted-foreground">
          © {year}. Built with ❤️ using{" "}
          <a
            href={caffeineUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary transition-colors"
          >
            caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}
