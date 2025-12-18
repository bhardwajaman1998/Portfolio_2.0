import { Github, Linkedin, Mail, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";

const socialLinks = [
  {
    label: "LinkedIn",
    href: "https://linkedin.com",
    icon: Linkedin,
  },
  {
    label: "GitHub",
    href: "https://github.com",
    icon: Github,
  },
  {
    label: "Resume",
    href: "/resume.pdf",
    icon: FileText,
  },
];

export function Contact() {
  return (
    <section id="contact" className="py-10 md:py-12">
      <div className="container mx-auto px-6 max-w-2xl text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
          Get in Touch
        </h2>

        <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
          Open to discussing new opportunities, interesting projects, 
          or just connecting with fellow engineers.
        </p>

        <a
          href="mailto:hello@example.com"
          className="inline-flex items-center gap-2 text-lg font-medium text-foreground hover:text-foreground/80 transition-colors mb-10"
        >
          <Mail size={20} />
          hello@example.com
        </a>

        <div className="flex justify-center gap-4">
          {socialLinks.map((link) => (
            <Button
              key={link.label}
              variant="outline"
              size="lg"
              className="glass-button border-0"
              asChild
            >
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="gap-2"
              >
                <link.icon size={18} />
                {link.label}
              </a>
            </Button>
          ))}
        </div>
      </div>
    </section>
  );
}
