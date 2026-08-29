import { icons, type LucideProps } from "lucide-react";

/**
 * Renders a lucide icon by name so mock data can carry icon identifiers
 * exactly as a JSON API would.
 */
export function Icon({ name, ...props }: { name: string } & LucideProps) {
  const LucideIcon = icons[name as keyof typeof icons] ?? icons.Circle;
  return <LucideIcon {...props} />;
}
