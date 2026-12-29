export function ProductFactRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  if (!value) return null;
  return (
    <div className="flex min-h-12 items-center justify-between gap-5 border-b border-t-foreground py-2 first:border-t lg:nth-2:border-t">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="text-right font-bold">{value}</dd>
    </div>
  );
}
