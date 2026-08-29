import { Link } from "@tanstack/react-router";
import { totalAssetCount } from "@/data/categories";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto flex max-w-[1600px] flex-col gap-3 px-4 py-6 text-[12px] text-muted-foreground sm:flex-row sm:items-center sm:justify-between lg:px-6">
        <p className="label-mono">FABRIK · {totalAssetCount.toLocaleString()} assets indexed</p>
        <nav className="flex flex-wrap gap-4">
          <Link to="/explore" className="hover:text-foreground">
            Explore
          </Link>
          <Link to="/components" className="hover:text-foreground">
            Components
          </Link>
          <Link to="/colors" className="hover:text-foreground">
            Color Lab
          </Link>
          <Link to="/collections" className="hover:text-foreground">
            Collections
          </Link>
        </nav>
      </div>
    </footer>
  );
}
