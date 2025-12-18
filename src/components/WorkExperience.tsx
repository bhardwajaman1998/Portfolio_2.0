const experiences = [
  {
    period: "2022 - Present",
    title: "Senior iOS Engineer",
    company: "TechCorp Inc.",
    responsibilities: [
      "Led development of flagship iOS app serving 2M+ users",
      "Architected migration from UIKit to SwiftUI",
    ],
    tech: ["Swift", "SwiftUI", "Combine", "Core Data"],
  },
  {
    period: "2020 - 2022",
    title: "iOS Engineer",
    company: "StartupXYZ",
    responsibilities: [
      "Built features for a fintech app from scratch to App Store launch",
      "Implemented offline-first sync with Core Data and CloudKit",
    ],
    tech: ["Swift", "UIKit", "RxSwift", "CloudKit"],
  },
  {
    period: "2018 - 2020",
    title: "Junior iOS Developer",
    company: "Agency Studio",
    responsibilities: [
      "Developed and maintained client apps across various industries",
      "Collaborated with designers to implement pixel-perfect UIs",
    ],
    tech: ["Swift", "Objective-C", "UIKit", "REST APIs"],
  },
  {
    period: "2017 - 2018",
    title: "iOS Intern",
    company: "MobileLabs",
    responsibilities: [
      "Contributed to core features of the main product",
      "Wrote unit and UI tests to improve code coverage",
    ],
    tech: ["Swift", "XCTest", "Git"],
  },
];

export function WorkExperience() {
  return (
    <section id="experience" className="py-10 md:py-12 glass-section">
      <div className="container mx-auto px-6 max-w-4xl">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8">
          Work Experience
        </h2>

        <div className="space-y-0">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="grid md:grid-cols-[180px_1fr] gap-4 md:gap-8 py-8 border-b border-border last:border-b-0"
            >
              <div className="text-sm text-muted-foreground font-medium">
                {exp.period}
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground">
                  {exp.title}
                </h3>
                <p className="text-muted-foreground mb-3">{exp.company}</p>
                <ul className="space-y-1 mb-4">
                  {exp.responsibilities.map((resp, i) => (
                    <li key={i} className="text-sm text-foreground/80">
                      {resp}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2">
                  {exp.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs px-3 py-1 glass rounded-full text-muted-foreground"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
