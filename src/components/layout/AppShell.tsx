import type { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { CommandPalette } from "@/components/library/CommandPalette";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <CommandPalette />
    </div>
  );
}

export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow: string;
  title: string;
  description: string;
  actions?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4 border-b border-border pb-6 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        <p className="label-mono">{eyebrow}</p>
        <h1 className="mt-2 text-[28px] font-semibold leading-tight sm:text-[34px]">{title}</h1>
        <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">{description}</p>
      </div>
      {actions}
    </div>
  );
}

export function PageBody({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto flex max-w-[1600px] flex-col gap-6 px-4 py-8 lg:px-6">{children}</div>
  );
}
