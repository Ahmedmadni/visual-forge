export type TabsVariant = "content-width" | "full-width" | "vertical";
export type Direction = "ltr" | "rtl";

export function tabDestination(
  key: string,
  current: number,
  variant: TabsVariant,
  direction: Direction,
  count = 3,
): number | null {
  if (key === "Home") return 0;
  if (key === "End") return count - 1;

  let delta = 0;
  if (variant === "vertical") {
    if (key === "ArrowDown") delta = 1;
    else if (key === "ArrowUp") delta = -1;
    else return null;
  } else {
    if (key === "ArrowRight") delta = direction === "rtl" ? -1 : 1;
    else if (key === "ArrowLeft") delta = direction === "rtl" ? 1 : -1;
    else return null;
  }
  return (current + delta + count) % count;
}
