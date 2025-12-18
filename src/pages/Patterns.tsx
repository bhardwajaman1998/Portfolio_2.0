import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Link } from "react-router-dom";
import { ArrowLeft, ChevronDown } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const patterns = [
  {
    id: "coordinator",
    title: "Coordinator Pattern",
    description: "Decouples navigation logic from view controllers for better testability and reusability.",
    code: `protocol Coordinator: AnyObject {
    var childCoordinators: [Coordinator] { get set }
    var navigationController: UINavigationController { get set }
    func start()
}

class MainCoordinator: Coordinator {
    var childCoordinators = [Coordinator]()
    var navigationController: UINavigationController
    
    init(navigationController: UINavigationController) {
        self.navigationController = navigationController
    }
    
    func start() {
        let vc = HomeViewController()
        vc.coordinator = self
        navigationController.pushViewController(vc, animated: false)
    }
    
    func showDetail(for item: Item) {
        let vc = DetailViewController(item: item)
        vc.coordinator = self
        navigationController.pushViewController(vc, animated: true)
    }
}`,
  },
  {
    id: "dependency-injection",
    title: "Dependency Injection Container",
    description: "A simple DI container for managing dependencies without heavy frameworks.",
    code: `final class DIContainer {
    static let shared = DIContainer()
    private var services: [String: Any] = [:]
    
    private init() {}
    
    func register<T>(_ type: T.Type, service: T) {
        let key = String(describing: type)
        services[key] = service
    }
    
    func resolve<T>(_ type: T.Type) -> T? {
        let key = String(describing: type)
        return services[key] as? T
    }
}

// Usage
protocol NetworkServiceProtocol {
    func fetch<T: Decodable>(from url: URL) async throws -> T
}

// Register
DIContainer.shared.register(
    NetworkServiceProtocol.self, 
    service: NetworkService()
)

// Resolve
let networkService = DIContainer.shared.resolve(NetworkServiceProtocol.self)`,
  },
  {
    id: "repository",
    title: "Repository Pattern",
    description: "Abstracts data access logic and provides a clean API for data operations.",
    code: `protocol UserRepository {
    func getUser(id: String) async throws -> User
    func saveUser(_ user: User) async throws
    func deleteUser(id: String) async throws
}

final class UserRepositoryImpl: UserRepository {
    private let remoteDataSource: UserRemoteDataSource
    private let localDataSource: UserLocalDataSource
    
    init(remote: UserRemoteDataSource, local: UserLocalDataSource) {
        self.remoteDataSource = remote
        self.localDataSource = local
    }
    
    func getUser(id: String) async throws -> User {
        // Try local first
        if let cachedUser = try? await localDataSource.getUser(id: id) {
            return cachedUser
        }
        
        // Fetch from remote
        let user = try await remoteDataSource.getUser(id: id)
        try? await localDataSource.saveUser(user)
        return user
    }
    
    func saveUser(_ user: User) async throws {
        try await remoteDataSource.saveUser(user)
        try await localDataSource.saveUser(user)
    }
    
    func deleteUser(id: String) async throws {
        try await remoteDataSource.deleteUser(id: id)
        try await localDataSource.deleteUser(id: id)
    }
}`,
  },
  {
    id: "result-builder",
    title: "Result Builder for DSLs",
    description: "Create expressive domain-specific languages using Swift result builders.",
    code: `@resultBuilder
struct AlertBuilder {
    static func buildBlock(_ components: AlertAction...) -> [AlertAction] {
        components
    }
    
    static func buildOptional(_ component: [AlertAction]?) -> [AlertAction] {
        component ?? []
    }
    
    static func buildEither(first: [AlertAction]) -> [AlertAction] {
        first
    }
    
    static func buildEither(second: [AlertAction]) -> [AlertAction] {
        second
    }
}

struct AlertAction {
    let title: String
    let style: UIAlertAction.Style
    let handler: () -> Void
}

func buildAlert(
    title: String,
    message: String,
    @AlertBuilder actions: () -> [AlertAction]
) -> UIAlertController {
    let alert = UIAlertController(
        title: title,
        message: message,
        preferredStyle: .alert
    )
    
    for action in actions() {
        alert.addAction(UIAlertAction(
            title: action.title,
            style: action.style,
            handler: { _ in action.handler() }
        ))
    }
    
    return alert
}

// Usage
let alert = buildAlert(title: "Confirm", message: "Delete item?") {
    AlertAction(title: "Cancel", style: .cancel) {}
    AlertAction(title: "Delete", style: .destructive) {
        deleteItem()
    }
}`,
  },
  {
    id: "async-sequence",
    title: "AsyncSequence for Pagination",
    description: "Use AsyncSequence to handle paginated API responses elegantly.",
    code: `struct PaginatedItems<T: Decodable>: AsyncSequence {
    typealias Element = [T]
    
    let fetchPage: (Int) async throws -> PageResponse<T>
    
    func makeAsyncIterator() -> AsyncIterator {
        AsyncIterator(fetchPage: fetchPage)
    }
    
    struct AsyncIterator: AsyncIteratorProtocol {
        let fetchPage: (Int) async throws -> PageResponse<T>
        var currentPage = 0
        var hasMore = true
        
        mutating func next() async throws -> [T]? {
            guard hasMore else { return nil }
            
            let response = try await fetchPage(currentPage)
            currentPage += 1
            hasMore = response.hasNextPage
            
            return response.items.isEmpty ? nil : response.items
        }
    }
}

// Usage
let items = PaginatedItems<Article> { page in
    try await api.fetchArticles(page: page)
}

for try await batch in items {
    articles.append(contentsOf: batch)
    updateUI()
}`,
  },
];

const Patterns = () => {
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
            Engineering Patterns
          </h1>
          <p className="text-xl text-muted-foreground mb-12">
            Reusable solutions to common iOS problems that I use in production.
          </p>

          <Accordion type="single" collapsible className="space-y-4">
            {patterns.map((pattern) => (
              <AccordionItem
                key={pattern.id}
                value={pattern.id}
                className="border border-border rounded-xl px-6 data-[state=open]:bg-card"
              >
                <AccordionTrigger className="hover:no-underline py-6">
                  <div className="text-left">
                    <h3 className="text-lg font-semibold text-foreground">
                      {pattern.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      {pattern.description}
                    </p>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pb-6">
                  <pre className="bg-foreground text-background p-4 rounded-lg overflow-x-auto text-sm">
                    <code>{pattern.code}</code>
                  </pre>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Patterns;
