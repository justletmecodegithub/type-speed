import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { TextareaHTMLAttributes } from "react";

interface TextareaFieldProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  required?: boolean;
}

export function TextareaField({ label, required, className, ...props }: TextareaFieldProps) {
  return (
    <div className="space-y-2">
      <Label className="text-foreground/80 font-medium">
        {label}
        {required && <span className="text-primary ml-1">*</span>}
      </Label>
      <Textarea
        className={cn(
          "bg-secondary border-border/50 text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-primary/20 resize-none",
          className
        )}
        {...props}
      />
    </div>
  );
}
