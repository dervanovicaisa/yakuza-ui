import type { HTMLAttributes } from "react";
import { cn } from "../../lib/cn";
import styles from "./Badge.module.css";
export type BadgeVariant = "default" | "secondary" | "outline";
export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> { variant?: BadgeVariant; }
export default function Badge({ variant = "default", className, ...props }: BadgeProps) {
  return <span {...props} className={cn(styles.root, styles[variant], className)} />;
}
