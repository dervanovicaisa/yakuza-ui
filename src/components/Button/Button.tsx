import type { ReactNode } from "react";
import clsx from "clsx";
import styles from "./Button.module.css";

export interface ButtonProps {
  className?: string;
  variant?: string;
  disableShadow?: boolean;
  disabled?: boolean;
  startIcon?: ReactNode;
  endIcon?: ReactNode;
  size?: string;
  color?: string;
  label?: ReactNode;
}

const variantClasses: Record<string, string> = {
  default: styles.default,
  primary: styles.default,
  solid: styles.default,
  secondary: styles.secondary,
  outline: styles.outline,
  ghost: styles.ghost,
  text: styles.ghost,
  destructive: styles.destructive,
  danger: styles.destructive,
  link: styles.link,
};

const sizeClasses: Record<string, string> = {
  sm: styles.sizeSm,
  md: styles.sizeMd,
  lg: styles.sizeLg,
};

function Button({
  className,
  variant,
  disableShadow,
  disabled,
  startIcon,
  endIcon,
  size,
  color,
  label,
}: ButtonProps) {
  const resolvedVariant =
    variant === "outline" || variant === "text"
      ? variantClasses[variant]
      : variantClasses[color ?? variant ?? "default"];
  const classes = clsx(
    styles.root,
    sizeClasses[size ?? "md"],
    resolvedVariant,
    className
  );

  return (
    <button className={classes} disabled={disabled}>
      {startIcon !== undefined ? (
        <span className={styles.icon} aria-hidden="true">{startIcon}</span>
      ) : null}
      {label}
      {endIcon !== undefined ? (
        <span className={styles.icon} aria-hidden="true">{endIcon}</span>
      ) : null}
    </button>
  );
}

export default Button;
