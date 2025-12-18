import { ArrowUpRight } from "lucide-react";

const writings = [
  {
    title: "Clean Architecture in SwiftUI",
    excerpt: "How I structure large-scale SwiftUI apps for maintainability and testability.",
    link: "https://linkedin.com",
  },
  {
    title: "Offline-First Sync Strategies",
    excerpt: "Patterns for building reliable offline experiences with Core Data and CloudKit.",
    link: "https://linkedin.com",
  },
  {
    title: "Performance Optimization Tips",
    excerpt: "Practical techniques I use to make iOS apps feel fast and responsive.",
    link: "https://linkedin.com",
  },
  {
    title: "SwiftUI State Management",
    excerpt: "Comparing @State, @StateObject, and @ObservableObject for different use cases.",
    link: "https://linkedin.com",
  },
  {
    title: "Building Accessible iOS Apps",
    excerpt: "Why accessibility matters and how to implement it properly in SwiftUI.",
    link: "https://linkedin.com",
  },
  {
    title: "Dependency Injection in Swift",
    excerpt: "Simple patterns for managing dependencies without complex frameworks.",
    link: "https://linkedin.com",
  },
];

export function WritingMarquee() {
  const duplicatedWritings = [...writings, ...writings];

  return (
    <section id="writing" className="py-10 md:py-12 glass-section overflow-hidden">
      <div className="container mx-auto px-6 max-w-5xl mb-6">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">
          Writing & Public Learnings
        </h2>
      </div>

      <div className="relative">
        <div className="flex animate-marquee hover:[animation-play-state:paused]">
          {duplicatedWritings.map((item, index) => (
            <a
              key={index}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-shrink-0 w-80 mx-3 p-6 glass-glow rounded-2xl hover:shadow-lg transition-all duration-300 group"
            >
              <h3 className="text-base font-semibold text-foreground mb-2 line-clamp-1">
                {item.title}
              </h3>
              <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                {item.excerpt}
              </p>
              <span className="inline-flex items-center gap-1 text-sm font-medium text-foreground group-hover:gap-2 transition-all">
                Read on LinkedIn
                <ArrowUpRight size={14} />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
