import { forwardRef } from "react";
import * as SeparatorPrimitive from "@radix-ui/react-separator";
import { cn } from "../../lib/cn";
import styles from "./Separator.module.css";
export interface SeparatorProps extends SeparatorPrimitive.SeparatorProps {}
const Separator = forwardRef<HTMLDivElement, SeparatorProps>(function Separator({ className, orientation = "horizontal", ...props }, ref) {
  return <SeparatorPrimitive.Root ref={ref} orientation={orientation} className={cn(styles.root, orientation === "vertical" && styles.vertical, className)} {...props} />;
});
Separator.displayName = "Separator";
export default Separator;
