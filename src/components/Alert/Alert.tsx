import { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import { cn } from "../../lib/cn";
import styles from "./Alert.module.css";
export type AlertVariant =
  | "default"
  | "info"
  | "success"
  | "warning"
  | "destructive";
export interface AlertProps extends HTMLAttributes<HTMLDivElement> { variant?: AlertVariant; }
export const Alert = forwardRef<HTMLDivElement, AlertProps>(function Alert({ variant = "default", className, ...props }, ref) {
  const role = variant === "destructive" || variant === "warning" ? "alert" : "status";
  return <div ref={ref} role={role} className={cn(styles.root, styles[variant], className)} {...props} />;
});
Alert.displayName = "Alert";
export function AlertTitle({ className, ...props }: HTMLAttributes<HTMLHeadingElement>) {
  return <h5 className={cn(styles.title, className)} {...props} />;
}
export function AlertDescription({ className, ...props }: HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn(styles.description, className)} {...props} />;
}
