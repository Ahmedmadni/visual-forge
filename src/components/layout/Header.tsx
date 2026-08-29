import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Icon } from "@/lib/icon";
import { useTheme } from "@/lib/theme";
import { useCommandPalette } from "@/lib/command-palette";
import { useCollections } from "@/lib/collections";
import { cn } from "@/lib/utils";

const nav = [
  { to: "/explore", label: "Explore" },
  { to: "/components", label: "Components" },
  { to: "/sections", label: "Sections" },
  { to: "/animations", label: "Animations" },
  { to: "/icons", label: "Icons" },
  { to: "/colors", label: "Colors" },
  { to: "/typography", label: "Typography" },
  { to: "/effects", label: "Effects" },
  { to: "/templates", label: "Templates" },
] as const;

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const { setOpen } = useCommandPalette();
  const { savedIds } = useCollections();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-[1600px] items-center gap-3 px-4 lg:px-6">
        <Link to="/" className="flex shrink-0 items-center gap-2 focus-ring rounded-md">
          <span className="grid size-7 place-items-center rounded-[7px] bg-foreground text-background">
            <Icon name="Blocks" className="size-4" />
          </span>
          <span className="font-display text-[15px] font-semibold tracking-tight">FABRIK</span>
        </Link>

        <nav className="hidden items-center xl:flex">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="rounded-md px-2.5 py-1.5 text-[13px] text-muted-foreground transition-colors hover:bg-surface-muted hover:text-foreground"
              activeProps={{ className: "bg-surface-muted text-foreground" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex flex-1 items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="focus-ring flex h-9 w-full max-w-[280px] items-center gap-2 rounded-md border border-border bg-surface px-3 text-[13px] text-muted-foreground transition-colors hover:border-border-strong"
          >
            <Icon name="Search" className="size-3.5" />
            <span className="hidden truncate sm:inline">Search the library…</span>
            <kbd className="ml-auto hidden rounded border border-border bg-surface-muted px-1.5 py-0.5 font-mono text-[10px] sm:inline">
              ⌘K
            </kbd>
          </button>

          <IconBtn label="Toggle theme" onClick={toggleTheme}>
            <Icon name={theme === "dark" ? "Sun" : "Moon"} className="size-4" />
          </IconBtn>

          <Link
            to="/collections"
            className="focus-ring relative grid size-9 place-items-center rounded-md border border-border bg-surface text-muted-foreground transition-colors hover:text-foreground"
            aria-label="Collections"
          >
            <Icon name="Bookmark" className="size-4" />
            {savedIds.length > 0 && (
              <span className="absolute -right-1 -top-1 grid min-w-4 place-items-center rounded-full bg-primary px-1 font-mono text-[10px] text-primary-foreground">
                {savedIds.length}
              </span>
            )}
          </Link>

          <button
            type="button"
            className="focus-ring hidden size-9 place-items-center rounded-full border border-border bg-surface-muted font-mono text-[11px] sm:grid"
            aria-label="Profile"
          >
            AE
          </button>

          <IconBtn
            label={mobileOpen ? "Close menu" : "Open menu"}
            className="xl:hidden"
            onClick={() => setMobileOpen((v) => !v)}
          >
            <Icon name={mobileOpen ? "X" : "Menu"} className="size-4" />
          </IconBtn>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="grid grid-cols-2 gap-1 border-t border-border p-3 xl:hidden"
        >
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setMobileOpen(false)}
              className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-surface-muted hover:text-foreground"
              activeProps={{ className: "bg-surface-muted text-foreground" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

function IconBtn({
  children,
  label,
  onClick,
  className,
}: {
  children: React.ReactNode;
  label: string;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={cn(
        "focus-ring grid size-9 place-items-center rounded-md border border-border bg-surface text-muted-foreground transition-colors hover:text-foreground",
        className,
      )}
    >
      {children}
    </button>
  );
}
