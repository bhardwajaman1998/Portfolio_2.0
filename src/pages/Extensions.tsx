import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Link } from "react-router-dom";
import { ArrowLeft, Copy, Check } from "lucide-react";
import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const extensionCategories = [
  {
    name: "UI Extensions",
    extensions: [
      {
        id: "view-corner-radius",
        title: "Rounded Corners with Specific Corners",
        code: `extension View {
    func cornerRadius(_ radius: CGFloat, corners: UIRectCorner) -> some View {
        clipShape(RoundedCorner(radius: radius, corners: corners))
    }
}

struct RoundedCorner: Shape {
    var radius: CGFloat = .infinity
    var corners: UIRectCorner = .allCorners
    
    func path(in rect: CGRect) -> Path {
        let path = UIBezierPath(
            roundedRect: rect,
            byRoundingCorners: corners,
            cornerRadii: CGSize(width: radius, height: radius)
        )
        return Path(path.cgPath)
    }
}

// Usage
Text("Hello")
    .cornerRadius(16, corners: [.topLeft, .topRight])`,
      },
      {
        id: "shimmer",
        title: "Shimmer Loading Effect",
        code: `struct ShimmerModifier: ViewModifier {
    @State private var phase: CGFloat = 0
    
    func body(content: Content) -> some View {
        content
            .overlay(
                GeometryReader { geometry in
                    LinearGradient(
                        colors: [
                            .clear,
                            .white.opacity(0.4),
                            .clear
                        ],
                        startPoint: .leading,
                        endPoint: .trailing
                    )
                    .frame(width: geometry.size.width * 2)
                    .offset(x: -geometry.size.width + phase * geometry.size.width * 2)
                }
            )
            .mask(content)
            .onAppear {
                withAnimation(.linear(duration: 1.5).repeatForever(autoreverses: false)) {
                    phase = 1
                }
            }
    }
}

extension View {
    func shimmer() -> some View {
        modifier(ShimmerModifier())
    }
}

// Usage
RoundedRectangle(cornerRadius: 8)
    .fill(Color.gray.opacity(0.3))
    .shimmer()`,
      },
      {
        id: "keyboard-dismiss",
        title: "Dismiss Keyboard on Tap",
        code: `extension View {
    func dismissKeyboardOnTap() -> some View {
        self.onTapGesture {
            UIApplication.shared.sendAction(
                #selector(UIResponder.resignFirstResponder),
                to: nil,
                from: nil,
                for: nil
            )
        }
    }
}

// For ScrollView
extension View {
    func dismissKeyboardInteractively() -> some View {
        self.simultaneousGesture(
            DragGesture().onChanged { _ in
                UIApplication.shared.sendAction(
                    #selector(UIResponder.resignFirstResponder),
                    to: nil,
                    from: nil,
                    for: nil
                )
            }
        )
    }
}`,
      },
    ],
  },
  {
    name: "String Extensions",
    extensions: [
      {
        id: "string-validation",
        title: "Email & URL Validation",
        code: `extension String {
    var isValidEmail: Bool {
        let regex = #"^[A-Z0-9a-z._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}$"#
        return range(of: regex, options: .regularExpression) != nil
    }
    
    var isValidURL: Bool {
        guard let url = URL(string: self) else { return false }
        return UIApplication.shared.canOpenURL(url)
    }
    
    var isValidPhoneNumber: Bool {
        let regex = #"^\\+?[1-9]\\d{1,14}$"#
        return range(of: regex, options: .regularExpression) != nil
    }
}

// Usage
"test@example.com".isValidEmail // true
"invalid-email".isValidEmail // false`,
      },
      {
        id: "string-formatting",
        title: "String Formatting Helpers",
        code: `extension String {
    func truncated(to length: Int, trailing: String = "...") -> String {
        if count > length {
            return String(prefix(length)) + trailing
        }
        return self
    }
    
    var capitalizedFirstLetter: String {
        prefix(1).capitalized + dropFirst()
    }
    
    func localized(comment: String = "") -> String {
        NSLocalizedString(self, comment: comment)
    }
    
    var trimmed: String {
        trimmingCharacters(in: .whitespacesAndNewlines)
    }
}

// Usage
"Hello World".truncated(to: 5) // "Hello..."`,
      },
    ],
  },
  {
    name: "Date Extensions",
    extensions: [
      {
        id: "date-relative",
        title: "Relative Date Formatting",
        code: `extension Date {
    var relativeFormatted: String {
        let formatter = RelativeDateTimeFormatter()
        formatter.unitsStyle = .full
        return formatter.localizedString(for: self, relativeTo: Date())
    }
    
    var timeAgo: String {
        let calendar = Calendar.current
        let now = Date()
        let components = calendar.dateComponents(
            [.minute, .hour, .day, .weekOfYear, .month, .year],
            from: self,
            to: now
        )
        
        if let years = components.year, years > 0 {
            return years == 1 ? "1 year ago" : "\\(years) years ago"
        }
        if let months = components.month, months > 0 {
            return months == 1 ? "1 month ago" : "\\(months) months ago"
        }
        if let weeks = components.weekOfYear, weeks > 0 {
            return weeks == 1 ? "1 week ago" : "\\(weeks) weeks ago"
        }
        if let days = components.day, days > 0 {
            return days == 1 ? "Yesterday" : "\\(days) days ago"
        }
        if let hours = components.hour, hours > 0 {
            return hours == 1 ? "1 hour ago" : "\\(hours) hours ago"
        }
        if let minutes = components.minute, minutes > 0 {
            return minutes == 1 ? "1 minute ago" : "\\(minutes) minutes ago"
        }
        return "Just now"
    }
}`,
      },
      {
        id: "date-helpers",
        title: "Date Calculation Helpers",
        code: `extension Date {
    var startOfDay: Date {
        Calendar.current.startOfDay(for: self)
    }
    
    var endOfDay: Date {
        Calendar.current.date(byAdding: .day, value: 1, to: startOfDay)!
            .addingTimeInterval(-1)
    }
    
    var startOfWeek: Date {
        Calendar.current.date(
            from: Calendar.current.dateComponents([.yearForWeekOfYear, .weekOfYear], from: self)
        )!
    }
    
    var startOfMonth: Date {
        Calendar.current.date(
            from: Calendar.current.dateComponents([.year, .month], from: self)
        )!
    }
    
    func adding(_ component: Calendar.Component, value: Int) -> Date {
        Calendar.current.date(byAdding: component, value: value, to: self)!
    }
    
    var isToday: Bool {
        Calendar.current.isDateInToday(self)
    }
    
    var isYesterday: Bool {
        Calendar.current.isDateInYesterday(self)
    }
}`,
      },
    ],
  },
  {
    name: "Collection Extensions",
    extensions: [
      {
        id: "safe-subscript",
        title: "Safe Array Subscript",
        code: `extension Collection {
    subscript(safe index: Index) -> Element? {
        indices.contains(index) ? self[index] : nil
    }
}

extension Array {
    mutating func remove(where predicate: (Element) -> Bool) -> Element? {
        guard let index = firstIndex(where: predicate) else { return nil }
        return remove(at: index)
    }
}

// Usage
let array = [1, 2, 3]
array[safe: 5] // nil instead of crash
array[safe: 1] // Optional(2)`,
      },
      {
        id: "unique",
        title: "Remove Duplicates Preserving Order",
        code: `extension Sequence where Element: Hashable {
    func uniqued() -> [Element] {
        var seen = Set<Element>()
        return filter { seen.insert($0).inserted }
    }
}

extension Sequence {
    func uniqued<T: Hashable>(by keyPath: KeyPath<Element, T>) -> [Element] {
        var seen = Set<T>()
        return filter { seen.insert($0[keyPath: keyPath]).inserted }
    }
}

// Usage
[1, 2, 2, 3, 3, 3].uniqued() // [1, 2, 3]
users.uniqued(by: \\.id) // Unique users by ID`,
      },
    ],
  },
];

const CopyButton = ({ text }: { text: string }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={handleCopy}
      className="absolute top-3 right-3 p-2 rounded-md bg-background/10 hover:bg-background/20 transition-colors"
      aria-label="Copy code"
    >
      {copied ? (
        <Check size={16} className="text-green-400" />
      ) : (
        <Copy size={16} className="text-background/70" />
      )}
    </button>
  );
};

const Extensions = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="py-16 md:py-24">
        <div className="container mx-auto px-6 max-w-3xl">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
          >
            <ArrowLeft size={16} />
            Back to home
          </Link>

          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Reusable iOS Extensions
          </h1>
          <p className="text-xl text-muted-foreground mb-12">
            Production-tested Swift extensions organized by category.
          </p>

          <div className="space-y-12">
            {extensionCategories.map((category) => (
              <section key={category.name}>
                <h2 className="text-2xl font-semibold text-foreground mb-6">
                  {category.name}
                </h2>

                <Accordion type="single" collapsible className="space-y-4">
                  {category.extensions.map((ext) => (
                    <AccordionItem
                      key={ext.id}
                      value={ext.id}
                      className="border border-border rounded-xl px-6 data-[state=open]:bg-card"
                    >
                      <AccordionTrigger className="hover:no-underline py-5">
                        <span className="text-base font-medium text-foreground text-left">
                          {ext.title}
                        </span>
                      </AccordionTrigger>
                      <AccordionContent className="pb-6">
                        <div className="relative">
                          <CopyButton text={ext.code} />
                          <pre className="bg-foreground text-background p-4 rounded-lg overflow-x-auto text-sm pr-12">
                            <code>{ext.code}</code>
                          </pre>
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </section>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Extensions;
