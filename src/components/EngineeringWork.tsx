import { Link } from "react-router-dom";
import { ArrowRight, Code2, Puzzle } from "lucide-react";

const engineeringItems = [
  {
    title: "Engineering Patterns",
    description: "Reusable solutions to common iOS problems. Architecture patterns, dependency injection, and state management approaches I use in production.",
    href: "/patterns",
    icon: Puzzle,
  },
  {
    title: "Reusable iOS Extensions",
    description: "Production-tested UI and utility extensions. Copy-friendly code snippets organized by category for quick integration.",
    href: "/extensions",
    icon: Code2,
  },
];

export function EngineeringWork() {
  return (
    <section id="engineering-work" className="py-10 md:py-12">
      <div className="container mx-auto px-6 max-w-4xl">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8">
          Engineering Work
        </h2>

        <div className="space-y-6">
          {engineeringItems.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className="group block p-8 glass-glow rounded-2xl hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 glass rounded-xl">
                  <item.icon size={24} className="text-foreground" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {item.description}
                  </p>
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-foreground group-hover:gap-2 transition-all">
                    Explore
                    <ArrowRight size={14} />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
