export function PriceTagRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="flex justify-between gap-5">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="font-extrabold whitespace-nowrap">{value}</dd>
    </div>
  );
}
