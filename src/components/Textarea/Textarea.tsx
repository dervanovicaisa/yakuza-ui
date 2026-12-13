import { forwardRef, type TextareaHTMLAttributes } from "react";
import { cn } from "../../lib/cn";
import styles from "./Textarea.module.css";

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: boolean;
}

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  function Textarea({ className, error, ...props }, ref) {
    return (
      <textarea
        {...props}
        ref={ref}
        aria-invalid={error || props["aria-invalid"] || undefined}
        className={cn(styles.root, error && styles.error, className)}
      />
    );
  }
);
Textarea.displayName = "Textarea";
export default Textarea;
