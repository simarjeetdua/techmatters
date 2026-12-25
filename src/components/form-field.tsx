interface FormFieldProps {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}

export const fieldStyle =
  "mt-2 w-full rounded-lg border border-input bg-background px-3.5 text-base transition-colors hover:border-foreground/25 aria-invalid:border-destructive";

/** Connects an input to its label and error. Spread the result on the input. */
export function fieldProps(id: string, name: string, value?: string, error?: string) {
  return {
    id,
    name,
    defaultValue: value,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? `${id}-error` : undefined,
  };
}

export function FormField({ id, label, error, children }: FormFieldProps) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
