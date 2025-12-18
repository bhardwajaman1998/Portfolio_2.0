import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const apps = [
  {
    id: "fitness-tracker",
    name: "FitSync Pro",
    description: "Health and fitness tracking with HealthKit integration",
    image: "https://images.unsplash.com/photo-1526256262350-7da7584cf5eb?w=600&h=400&fit=crop",
  },
  {
    id: "task-manager",
    name: "TaskFlow",
    description: "Productivity app with offline-first architecture",
    image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=400&fit=crop",
  },
  {
    id: "finance-app",
    name: "SpendWise",
    description: "Personal finance management with real-time sync",
    image: "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?w=600&h=400&fit=crop",
  },
];

export function ShippedApps() {
  return (
    <section id="shipped-apps" className="py-10 md:py-12">
      <div className="container mx-auto px-6 max-w-6xl">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8">
          Shipped Apps
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {apps.map((app) => (
            <Link
              key={app.id}
              to={`/project/${app.id}`}
              className="group block glass-glow rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300"
            >
              <div className="aspect-[3/2] overflow-hidden bg-muted">
                <img
                  src={app.image}
                  alt={app.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-semibold text-foreground mb-1">
                  {app.name}
                </h3>
                <p className="text-sm text-muted-foreground mb-3">
                  {app.description}
                </p>
                <span className="inline-flex items-center gap-1 text-sm font-medium text-foreground group-hover:gap-2 transition-all">
                  View details
                  <ArrowRight size={14} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
