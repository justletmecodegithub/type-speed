import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { InputHTMLAttributes } from "react";

interface FormFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  required?: boolean;
}

export function FormField({ label, required, className, ...props }: FormFieldProps) {
  return (
    <div className="space-y-2">
      <Label className="text-foreground/80 font-medium">
        {label}
        {required && <span className="text-primary ml-1">*</span>}
      </Label>
      <Input
        className={cn(
          "bg-secondary border-border/50 text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-primary/20",
          className
        )}
        {...props}
      />
    </div>
  );
}
