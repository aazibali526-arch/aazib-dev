import { ChevronDown } from "lucide-react";
import type { ComponentPropsWithRef } from "react";
import {
  Field,
  fieldControlClasses,
  fieldStatusClasses,
  type FieldStatus,
} from "@/components/ui/Field";
import { cn } from "@/lib/utils";

interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps
  extends Omit<ComponentPropsWithRef<"select">, "id" | "children"> {
  id: string;
  label: string;
  placeholder: string;
  options: SelectOption[];
  message?: string;
  status?: FieldStatus;
  wrapperClassName?: string;
}

export function Select({
  id,
  label,
  placeholder,
  options,
  message,
  status = "default",
  className,
  wrapperClassName,
  ...props
}: SelectProps) {
  return (
    <Field
      id={id}
      label={label}
      message={message}
      status={status}
      className={wrapperClassName}
    >
      <div className="relative">
        <select
          {...props}
          id={id}
          aria-invalid={status === "error" ? true : undefined}
          aria-describedby={message ? `${id}-message` : undefined}
          className={cn(
            fieldControlClasses,
            fieldStatusClasses[status],
            "appearance-none pr-11",
            className,
          )}
        >
          <option value="">{placeholder}</option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown
          aria-hidden="true"
          strokeWidth={2}
          className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-slate-600"
        />
      </div>
    </Field>
  );
}