import { useState, useMemo } from "react";
import { Check, ChevronDown, ChevronUp } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Command,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
} from "@/components/ui/command";
import { cn } from "@/lib/utils";

type MultiselectProps<T> = {
  options: T[];
  selected: T[];
  onChange: (selected: T[]) => void;
  getLabel: (item: T) => string;
  getValue: (item: T) => string;
  placeholder?: string;
  searchPlaceholder?: string;
  emptyText?: string;
  disabled?: boolean;
  className?: string;
};

export function Select<T>({
  options,
  selected,
  onChange,
  getLabel,
  getValue,
  placeholder = "Select...",
  searchPlaceholder = "Search...",
  emptyText = "Nothing found.",
  disabled = false,
  className,
}: MultiselectProps<T>) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

  const selectedValues = useMemo(
    () => new Set(selected.map(getValue)),
    [selected, getValue],
  );

  const isSelected = (item: T) => selectedValues.has(getValue(item));

  const toggle = (item: T) => {
    if (isSelected(item)) {
      onChange(selected.filter((s) => getValue(s) !== getValue(item)));
    } else {
      onChange([...selected, item]);
    }
  };

  const filteredOptions = useMemo(() => {
    const query = search.trim().toLowerCase();
    const matches = query
      ? options.filter((o) => getLabel(o).toLowerCase().includes(query))
      : options;

    return [...matches].sort((a, b) => {
      const aSelected = isSelected(a);
      const bSelected = isSelected(b);
      if (aSelected === bSelected) return 0;
      return aSelected ? -1 : 1;
    });
  }, [options, search, selectedValues]);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          disabled={disabled}
          className={cn(
            "flex w-full items-center justify-between rounded-md border border-input bg-white px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-50",
            className,
          )}
        >
          <span
            className={cn(selected.length === 0 && "text-muted-foreground")}
          >
            {selected.length > 0
              ? `Selected (${selected.length})`
              : placeholder}
          </span>
          {open ? (
            <ChevronUp className="h-4 w-4 text-muted-foreground" />
          ) : (
            <ChevronDown className="h-4 w-4 text-muted-foreground" />
          )}
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-[--radix-popover-trigger-width] p-0">
        <Command shouldFilter={false}>
          <CommandInput
            placeholder={searchPlaceholder}
            value={search}
            onValueChange={setSearch}
          />
          <CommandList>
            <CommandEmpty>{emptyText}</CommandEmpty>
            <CommandGroup>
              {filteredOptions.map((option) => (
                <CommandItem
                  key={getValue(option)}
                  value={getLabel(option)}
                  onSelect={() => toggle(option)}
                  className="gap-2"
                >
                  <div
                    className={cn(
                      "flex h-4 w-4 items-center justify-center rounded border",
                      isSelected(option)
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-input",
                    )}
                  >
                    {isSelected(option) && <Check className="h-3 w-3" />}
                  </div>
                  {getLabel(option)}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
