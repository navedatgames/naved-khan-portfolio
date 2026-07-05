import { Mail, Heart } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./ui/Icons";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-white/5 py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex flex-col items-center md:items-start gap-2">
            <a
              href="#"
              className="text-xl font-bold bg-gradient-to-r from-accent to-accent-secondary bg-clip-text text-transparent"
            >
              NK.
            </a>
            <p className="text-sm text-muted">
              Software Engineer | Full Stack Developer
            </p>
          </div>

          <ul className="flex flex-wrap items-center justify-center gap-6">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm text-muted hover:text-foreground transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-4">
            <a
              href="https://github.com/navedatgames"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted hover:text-accent transition-colors"
              aria-label="GitHub"
            >
              <GitHubIcon size={18} />
            </a>
            <a
              href="https://www.linkedin.com/in/navedkhan786/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted hover:text-accent transition-colors"
              aria-label="LinkedIn"
            >
              <LinkedInIcon size={18} />
            </a>
            <a
              href="mailto:navedmahtab777@gmail.com"
              className="text-muted hover:text-accent transition-colors"
              aria-label="Email"
            >
              <Mail size={18} />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-white/5 text-center">
          <p className="text-sm text-muted flex items-center justify-center gap-1">
            Built with <Heart size={14} className="text-red-400" /> using
            Next.js &amp; Tailwind CSS
          </p>
          <p className="text-xs text-muted mt-1">
            &copy; {new Date().getFullYear()} Naved Mahtab Khan. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
