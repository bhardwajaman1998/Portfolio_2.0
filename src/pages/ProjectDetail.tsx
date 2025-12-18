import { useParams, Link } from "react-router-dom";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

const projectData: Record<string, {
  name: string;
  tagline: string;
  problem: string;
  solution: string;
  architecture: string;
  challenges: string;
  outcome: string;
  tech: string[];
  images: string[];
}> = {
  "fitness-tracker": {
    name: "FitSync Pro",
    tagline: "Health and fitness tracking with HealthKit integration",
    problem: "Users needed a reliable way to track their fitness progress across multiple data sources, with seamless sync between Apple Watch and iPhone. Existing solutions were either too complex or lacked proper HealthKit integration.",
    solution: "Built a native iOS app with deep HealthKit integration that automatically syncs workout data, sleep patterns, and activity metrics. Designed a clean dashboard that surfaces actionable insights without overwhelming users.",
    architecture: "MVVM architecture with Combine for reactive data flow. Used Core Data for local persistence with CloudKit sync for cross-device data. HealthKit queries run on background threads with proper authorization handling.",
    challenges: "HealthKit authorization is complex with multiple data types requiring individual permissions. Implemented a progressive onboarding flow that requests permissions contextually. Also tackled background refresh challenges to keep data current.",
    outcome: "4.8 star rating on App Store with 50K+ downloads. Users report 40% improvement in workout consistency due to progress tracking features.",
    tech: ["Swift", "SwiftUI", "HealthKit", "Core Data", "CloudKit", "Combine", "WidgetKit"],
    images: [
      "https://images.unsplash.com/photo-1526256262350-7da7584cf5eb?w=400&h=800&fit=crop",
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=800&fit=crop",
      "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=400&h=800&fit=crop",
      "https://images.unsplash.com/photo-1470468969717-61d5d54fd036?w=400&h=800&fit=crop",
    ],
  },
  "task-manager": {
    name: "TaskFlow",
    tagline: "Productivity app with offline-first architecture",
    problem: "Professionals needed a task management app that worked reliably without internet connection, with proper sync when back online. Most apps failed silently or created duplicates during sync conflicts.",
    solution: "Developed an offline-first task manager using CRDT-inspired conflict resolution. Tasks sync seamlessly when connectivity returns, with visual indicators showing sync status.",
    architecture: "Clean Architecture with separate domain, data, and presentation layers. Implemented a sync engine using CRDTs for conflict-free merging. Used Swift Concurrency for background operations.",
    challenges: "Conflict resolution for simultaneous edits was the biggest challenge. Designed a last-writer-wins strategy with merge support for list items. Also optimized Core Data queries for large task sets.",
    outcome: "Featured in App Store productivity category. 30K active users with 99.9% sync reliability.",
    tech: ["Swift", "SwiftUI", "Core Data", "CloudKit", "Swift Concurrency", "Push Notifications"],
    images: [
      "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=800&fit=crop",
      "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=400&h=800&fit=crop",
      "https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?w=400&h=800&fit=crop",
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=800&fit=crop",
    ],
  },
  "finance-app": {
    name: "SpendWise",
    tagline: "Personal finance management with real-time sync",
    problem: "Users struggled to maintain accurate spending records across multiple accounts. Manual entry was tedious, and existing apps lacked good categorization.",
    solution: "Created a finance app with intelligent transaction categorization using on-device ML. Supports manual entry with smart suggestions and receipt scanning.",
    architecture: "VIPER architecture for clear separation of concerns. Core ML models for transaction categorization. Keychain for secure credential storage.",
    challenges: "Training ML models for transaction categorization required extensive data preprocessing. Implemented privacy-preserving on-device inference without sending data to servers.",
    outcome: "Users save average of 2 hours per week on finance tracking. 92% categorization accuracy.",
    tech: ["Swift", "SwiftUI", "Core ML", "Vision", "Security", "Charts"],
    images: [
      "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?w=400&h=800&fit=crop",
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=800&fit=crop",
      "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=400&h=800&fit=crop",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=800&fit=crop",
    ],
  },
  "social-app": {
    name: "ConnectHub",
    tagline: "Social networking with end-to-end encryption",
    problem: "Users wanted a social platform where their conversations remained truly private. Existing encrypted messengers lacked rich social features.",
    solution: "Built a social networking app with E2E encryption for all messages and posts within private groups. Public posts are stored normally while private content is encrypted client-side.",
    architecture: "Protocol-oriented design with encryption handled at the service layer. Used CryptoKit for encryption operations. Messages are encrypted before leaving the device.",
    challenges: "Key exchange and rotation for group chats required careful protocol design. Implemented double-ratchet inspired algorithm for forward secrecy.",
    outcome: "Successfully passed third-party security audit. 10K users in closed beta with zero security incidents.",
    tech: ["Swift", "SwiftUI", "CryptoKit", "WebSocket", "Push Notifications", "Core Data"],
    images: [
      "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400&h=800&fit=crop",
      "https://images.unsplash.com/photo-1573152143286-0c422b4d2175?w=400&h=800&fit=crop",
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=800&fit=crop",
      "https://images.unsplash.com/photo-1557200134-90327ee9fafa?w=400&h=800&fit=crop",
    ],
  },
};

const ProjectDetail = () => {
  const { id } = useParams<{ id: string }>();
  const project = id ? projectData[id] : null;

  if (!project) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="py-32">
          <div className="container mx-auto px-6 max-w-3xl text-center">
            <h1 className="text-3xl font-bold mb-4">Project Not Found</h1>
            <Button asChild>
              <Link to="/">Return Home</Link>
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-28 pb-16 md:pt-32 md:pb-24">
        <div className="container mx-auto px-6 max-w-6xl">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
          >
            <ArrowLeft size={16} />
            Back to home
          </Link>

          <div className="grid lg:grid-cols-[1fr_320px] gap-12">
            {/* Main Content */}
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                {project.name}
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                {project.tagline}
              </p>

              <div className="flex flex-wrap gap-2 mb-12">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="text-sm px-3 py-1 bg-muted border border-border rounded-full text-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="space-y-10">
                <section>
                  <h2 className="text-xl font-semibold text-foreground mb-4">
                    Problem
                  </h2>
                  <p className="text-foreground/80 leading-relaxed">
                    {project.problem}
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-foreground mb-4">
                    What I Built
                  </h2>
                  <p className="text-foreground/80 leading-relaxed">
                    {project.solution}
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-foreground mb-4">
                    Architecture & Decisions
                  </h2>
                  <p className="text-foreground/80 leading-relaxed">
                    {project.architecture}
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-foreground mb-4">
                    Challenges
                  </h2>
                  <p className="text-foreground/80 leading-relaxed">
                    {project.challenges}
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-foreground mb-4">
                    Outcome
                  </h2>
                  <p className="text-foreground/80 leading-relaxed">
                    {project.outcome}
                  </p>
                </section>
              </div>
            </div>

            {/* Project Images Sidebar */}
            <aside className="lg:sticky lg:top-28 lg:self-start">
              <h3 className="text-sm font-medium text-muted-foreground mb-4 uppercase tracking-wider">
                Screenshots
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {project.images.map((image, index) => (
                  <div
                    key={index}
                    className="aspect-[9/16] rounded-xl overflow-hidden bg-muted border border-border"
                  >
                    <img
                      src={image}
                      alt={`${project.name} screenshot ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ProjectDetail;
