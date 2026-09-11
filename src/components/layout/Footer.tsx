import { Link } from "@tanstack/react-router";
import { conceptAssetCount, verifiedAssetCount } from "@/data/categories";
import { useLocale } from "@/lib/locale";

export function Footer() {
  const { locale, t } = useLocale();
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto flex max-w-[1600px] flex-col gap-3 px-4 py-6 text-[12px] text-muted-foreground sm:flex-row sm:items-center sm:justify-between lg:px-6">
        <p className="label-mono">
          FABRIK ·{" "}
          {t("footer.breakdown", {
            verified: verifiedAssetCount.toLocaleString(locale),
            concepts: conceptAssetCount.toLocaleString(locale),
          })}
        </p>
        <nav className="flex flex-wrap gap-4">
          <Link to="/explore" className="hover:text-foreground">
            {t("nav.explore")}
          </Link>
          <Link to="/components" className="hover:text-foreground">
            {t("nav.components")}
          </Link>
          <Link to="/colors" className="hover:text-foreground">
            {t("nav.colorLab")}
          </Link>
          <Link to="/collections" className="hover:text-foreground">
            {t("nav.collections")}
          </Link>
        </nav>
      </div>
    </footer>
  );
}
