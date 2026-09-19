import { useEffect, useState } from "react";
import type { CodeSample, VerifiedLibraryAsset } from "@/data/types";
import { loadVerifiedImplementation } from "@/data/verified-implementation-registry";
import { useLocale } from "@/lib/locale";
import { CodePanel } from "./CodePanel";

export function VerifiedCodePanel({ asset }: { asset: VerifiedLibraryAsset }) {
  const { t } = useLocale();
  const [samples, setSamples] = useState<CodeSample[] | null>(() => asset.code ?? null);
  const [failed, setFailed] = useState(false);
  const implementationKey = asset.verification.implementationKey;

  useEffect(() => {
    if (asset.code?.length) {
      setSamples(asset.code);
      return;
    }
    if (!implementationKey) return;
    let current = true;
    setSamples(null);
    setFailed(false);
    void loadVerifiedImplementation(implementationKey)
      .then((loaded) => {
        if (current) setSamples(loaded);
      })
      .catch(() => {
        if (current) setFailed(true);
      });
    return () => {
      current = false;
    };
  }, [asset.code, implementationKey]);

  if (failed) {
    return (
      <div role="alert" className="rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-sm">
        {t("asset.codeLoadFailed")}
      </div>
    );
  }
  if (!samples) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-lg border border-border bg-surface p-4 text-sm text-muted-foreground"
      >
        {t("asset.codeLoading")}
      </div>
    );
  }
  return (
    <div data-code-loaded={asset.preview} className="min-w-0 max-w-full">
      <CodePanel samples={samples} />
    </div>
  );
}
