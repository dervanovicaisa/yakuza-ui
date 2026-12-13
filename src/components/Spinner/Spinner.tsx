import { forwardRef, type HTMLAttributes } from "react";
import { cn } from "../../lib/cn";
import styles from "./Spinner.module.css";
export interface SpinnerProps extends HTMLAttributes<HTMLSpanElement> { size?: "sm" | "md" | "lg"; }
const Spinner = forwardRef<HTMLSpanElement, SpinnerProps>(function Spinner({ size = "md", className, ...props }, ref) {
  return <span ref={ref} role="status" aria-label="Loading" className={cn(styles.root, styles[size], className)} {...props} />;
});
Spinner.displayName = "Spinner";
export default Spinner;
