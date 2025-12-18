export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 border-t border-border">
      <div className="container mx-auto px-6 text-center">
        <p className="text-sm text-muted-foreground">
          {currentYear} iOS Engineer Portfolio. Built with React and TypeScript.
        </p>
      </div>
    </footer>
  );
}
