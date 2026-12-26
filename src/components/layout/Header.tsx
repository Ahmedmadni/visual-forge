import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Icon } from "@/lib/icon";
import { useTheme } from "@/lib/theme";
import { useCommandPalette } from "@/lib/command-palette";
import { useCollections } from "@/lib/collections";
import { cn } from "@/lib/utils";
import { useLocale, type TranslationKey } from "@/lib/locale";

const nav = [
  { to: "/explore", label: "nav.explore" },
  { to: "/studio", label: "nav.studio" },
  { to: "/components", label: "nav.components" },
  { to: "/sections", label: "nav.sections" },
  { to: "/animations", label: "nav.animations" },
  { to: "/icons", label: "nav.icons" },
  { to: "/colors", label: "nav.colors" },
  { to: "/typography", label: "nav.typography" },
  { to: "/effects", label: "nav.effects" },
  { to: "/templates", label: "nav.templates" },
] as const;

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const { setOpen } = useCommandPalette();
  const { savedIds } = useCollections();
  const { t, toggleLocale } = useLocale();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-xl">
      <div className="mx-auto grid h-14 max-w-[1600px] grid-cols-[auto_minmax(0,1fr)] items-center gap-3 px-4 sm:flex lg:px-6">
        <Link
          to="/"
          aria-label="FABRIK"
          className="flex shrink-0 items-center gap-2 focus-ring rounded-md"
        >
          <span className="grid size-7 place-items-center rounded-[7px] bg-foreground text-background">
            <Icon name="Blocks" className="size-4" />
          </span>
          <span className="hidden font-display text-[15px] font-semibold min-[360px]:inline">
            FABRIK
          </span>
        </Link>

        <nav className="hidden items-center xl:flex">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="rounded-md px-2.5 py-1.5 text-[13px] text-muted-foreground transition-colors hover:bg-surface-muted hover:text-foreground"
              activeProps={{ className: "bg-surface-muted text-foreground" }}
            >
              {t(item.label as TranslationKey)}
            </Link>
          ))}
        </nav>

        <div className="flex min-w-0 flex-1 items-center justify-end gap-1 sm:gap-2">
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label={t("header.search")}
            className="focus-ring flex size-9 shrink-0 items-center justify-center gap-2 rounded-md border border-border bg-surface text-[13px] text-muted-foreground transition-colors hover:border-border-strong sm:w-full sm:min-w-0 sm:max-w-[280px] sm:shrink sm:justify-start sm:px-3"
          >
            <Icon name="Search" className="size-3.5" />
            <span className="hidden truncate sm:inline">{t("header.search")}</span>
            <kbd className="ms-auto hidden rounded border border-border bg-surface-muted px-1.5 py-0.5 font-mono text-[10px] sm:inline">
              ⌘K
            </kbd>
          </button>

          <IconBtn label={t("header.toggleTheme")} onClick={toggleTheme}>
            <Icon name={theme === "dark" ? "Sun" : "Moon"} className="size-4" />
          </IconBtn>

          <button
            type="button"
            onClick={toggleLocale}
            aria-label={t("header.languageLabel")}
            className="focus-ring inline-flex h-9 min-w-9 shrink-0 items-center justify-center gap-1.5 rounded-md border border-border bg-surface px-2 font-mono text-[11px] font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <Icon name="Languages" className="size-3.5" />
            <span>{t("header.language")}</span>
          </button>

          <Link
            to="/collections"
            className="focus-ring relative grid size-9 shrink-0 place-items-center rounded-md border border-border bg-surface text-muted-foreground transition-colors hover:text-foreground"
            aria-label={t("nav.collections")}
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
            aria-label={t("header.profile")}
          >
            AE
          </button>

          <IconBtn
            label={mobileOpen ? t("header.closeMenu") : t("header.openMenu")}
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
              {t(item.label as TranslationKey)}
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
        "focus-ring grid size-9 shrink-0 place-items-center rounded-md border border-border bg-surface text-muted-foreground transition-colors hover:text-foreground",
        className,
      )}
    >
      {children}
    </button>
  );
}
