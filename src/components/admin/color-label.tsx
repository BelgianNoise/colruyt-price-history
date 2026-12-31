export function ColorLabel({ label, color }: { label: string; color: string }) {
  return (
    <span className="flex items-center gap-1.5 text-[0.8125rem] text-muted-foreground">
      <span
        className="size-2.5 shrink-0 rounded-xs"
        style={{ backgroundColor: color }}
      />
      {label}
    </span>
  );
}
