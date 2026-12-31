import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/shadcn/select";

export function CustomSelect<Value extends string>({
  label,
  items,
  value,
  onChange,
}: {
  label: string;
  items: { value: Value; label: string }[];
  value: Value;
  onChange: (value: Value) => void;
}) {
  return (
    <Select
      items={items}
      value={value}
      onValueChange={(selected) => selected && onChange(selected)}
    >
      <SelectTrigger
        aria-label={label}
        className="min-w-44 px-3 text-base data-[size=default]:h-11"
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent alignItemWithTrigger={false}>
        <SelectGroup>
          {items.map((item) => (
            <SelectItem
              key={item.value}
              value={item.value}
              className="min-h-10 px-2 text-base"
            >
              {item.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}
