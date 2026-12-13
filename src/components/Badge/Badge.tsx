import type { HTMLAttributes } from "react";
import clsx from "clsx";
import styles from "./Badge.module.css";

/** Supported Badge visual treatments. */
export type BadgeVariant = "default" | "secondary" | "outline" | "gold";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  /** Visual treatment; defaults to `default`. */
  variant?: BadgeVariant;
  /** Additional classes applied to the badge. */
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  default: styles.default,
  secondary: styles.secondary,
  outline: styles.outline,
  gold: styles.gold,
};

function Badge({
  variant = "default",
  className,
  children,
  ...rest
}: BadgeProps) {
  return (
    <span
      {...rest}
      className={clsx(styles.root, variantClasses[variant], className)}
    >
      {children}
    </span>
  );
}

Badge.displayName = "Badge";

export default Badge;
