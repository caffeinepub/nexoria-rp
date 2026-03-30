import { Button } from "@/components/ui/button";
import { LogIn, LogOut, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { login, clear, loginStatus, identity } = useInternetIdentity();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const navLinks = [
    { label: "About", href: "#about" },
    { label: "Rules", href: "#rules" },
    { label: "Join", href: "#join" },
    { label: "Staff", href: "#staff" },
  ];

  const isLoggedIn = loginStatus === "success" && !!identity;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/90 backdrop-blur-md border-b border-border"
          : "bg-transparent"
      }`}
    >
      <nav className="container mx-auto flex items-center justify-between h-16 px-4">
        {/* Logo */}
        <a
          href="#hero"
          className="flex items-center gap-2 group"
          data-ocid="nav.link"
        >
          <img
            src="/assets/nexoria-logo-custom.png"
            alt="Nexoria RP Logo"
            width={40}
            height={40}
            className="object-contain drop-shadow-[0_0_8px_rgba(0,150,255,0.7)]"
          />
          <span className="font-display font-bold text-xl tracking-widest gradient-text group-hover:opacity-90 transition-opacity">
            NEXORIA
          </span>
          <span className="font-display font-bold text-xl tracking-widest text-foreground/80">
            RP
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors hover:text-primary tracking-wide uppercase"
              data-ocid="nav.link"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Right Controls */}
        <div className="hidden md:flex items-center gap-3">
          {isLoggedIn ? (
            <Button
              variant="ghost"
              size="sm"
              onClick={clear}
              className="text-muted-foreground hover:text-foreground"
              data-ocid="nav.secondary_button"
            >
              <LogOut className="h-4 w-4 mr-1" />
              Logout
            </Button>
          ) : (
            <Button
              variant="ghost"
              size="sm"
              onClick={login}
              disabled={loginStatus === "logging-in"}
              className="text-muted-foreground hover:text-foreground"
              data-ocid="nav.secondary_button"
            >
              <LogIn className="h-4 w-4 mr-1" />
              Login
            </Button>
          )}
          <Button
            asChild
            size="sm"
            className="bg-primary text-primary-foreground glow-primary hover:opacity-90 font-semibold tracking-wide"
            data-ocid="nav.primary_button"
          >
            <a href="#join">Connect</a>
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          className="md:hidden p-2 text-muted-foreground hover:text-foreground"
          onClick={() => setMobileOpen(!mobileOpen)}
          data-ocid="nav.toggle"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-background/95 backdrop-blur-md border-b border-border"
          >
            <div className="container mx-auto px-4 py-4 flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="py-2 text-muted-foreground hover:text-primary transition-colors font-medium tracking-wide uppercase text-sm"
                  onClick={() => setMobileOpen(false)}
                  data-ocid="nav.link"
                >
                  {link.label}
                </a>
              ))}
              <div className="flex gap-2 pt-2">
                {isLoggedIn ? (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={clear}
                    data-ocid="nav.secondary_button"
                  >
                    <LogOut className="h-4 w-4 mr-1" /> Logout
                  </Button>
                ) : (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={login}
                    data-ocid="nav.secondary_button"
                  >
                    <LogIn className="h-4 w-4 mr-1" /> Login
                  </Button>
                )}
                <Button
                  size="sm"
                  className="bg-primary text-primary-foreground glow-primary"
                  onClick={() => {
                    setMobileOpen(false);
                    window.location.href = "#join";
                  }}
                  data-ocid="nav.primary_button"
                >
                  Connect
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
