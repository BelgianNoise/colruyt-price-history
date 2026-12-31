import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/shadcn/combobox";

type ComboboxOption = { value: string; label: string };

export function CustomCombobox({
  label,
  placeholder,
  emptyText,
  items,
  value,
  onChange,
}: {
  label: string;
  placeholder: string;
  emptyText: string;
  items: ComboboxOption[];
  value: string | undefined;
  onChange: (value: string | undefined) => void;
}) {
  return (
    <Combobox
      items={items}
      value={items.find((item) => item.value === value) ?? null}
      onValueChange={(selected) => onChange(selected?.value)}
      autoHighlight
    >
      <ComboboxInput
        aria-label={label}
        placeholder={placeholder}
        showClear
        className="h-11 w-72 max-w-full [&_input]:px-3 [&_input]:text-base"
      />
      <ComboboxContent>
        <ComboboxEmpty className="text-base">{emptyText}</ComboboxEmpty>
        <ComboboxList>
          {(item: ComboboxOption) => (
            <ComboboxItem
              key={item.value}
              value={item}
              className="min-h-10 px-2 text-base"
            >
              {item.label}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
}
