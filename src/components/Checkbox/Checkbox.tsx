import { forwardRef } from "react";
import * as CheckboxPrimitive from "@radix-ui/react-checkbox";
import { cn } from "../../lib/cn";
import styles from "./Checkbox.module.css";

export interface CheckboxProps extends CheckboxPrimitive.CheckboxProps {}

const Checkbox = forwardRef<HTMLButtonElement, CheckboxProps>(
  function Checkbox({ className, ...props }, ref) {
    return (
      <CheckboxPrimitive.Root ref={ref} className={cn(styles.root, className)} {...props}>
        <CheckboxPrimitive.Indicator className={styles.indicator}>
          <svg
            className={styles.checkMark}
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M3.5 8.2 6.7 11.4 12.5 4.8"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </CheckboxPrimitive.Indicator>
      </CheckboxPrimitive.Root>
    );
  }
);
Checkbox.displayName = "Checkbox";
export default Checkbox;
