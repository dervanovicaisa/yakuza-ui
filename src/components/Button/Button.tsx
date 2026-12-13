import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import clsx from "clsx";
import styles from "./Button.module.css";

/** Supported Button visual treatments. */
export type ButtonVariant =
  | "default"
  | "secondary"
  | "outline"
  | "ghost"
  | "destructive"
  | "link";

/** Supported Button sizes. */
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual treatment; defaults to `default`. */
  variant?: ButtonVariant;
  /** Button height; defaults to `md`. */
  size?: ButtonSize;
  /** Shows an in-button progress indicator and disables interaction. */
  loading?: boolean;
  /** Expands the button to the width of its container. */
  fullWidth?: boolean;
  /** Icon rendered before the button content. */
  startIcon?: ReactNode;
  /** Icon rendered after the button content. */
  endIcon?: ReactNode;
  /** Additional classes applied to the native button. */
  className?: string;
  /** @deprecated Use children instead. */
  label?: ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  default: styles.default,
  secondary: styles.secondary,
  outline: styles.outline,
  ghost: styles.ghost,
  destructive: styles.destructive,
  link: styles.link,
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: styles.sizeSm,
  md: styles.sizeMd,
  lg: styles.sizeLg,
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = "default",
    size = "md",
    loading = false,
    fullWidth = false,
    startIcon,
    endIcon,
    className,
    children,
    label,
    disabled,
    type = "button",
    ...rest
  },
  ref
) {
  return (
    <button
      {...rest}
      ref={ref}
      type={type}
      className={clsx(
        styles.root,
        variantClasses[variant],
        sizeClasses[size],
        fullWidth && styles.fullWidth,
        className
      )}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
    >
      {loading && <span className={styles.spinner} aria-hidden="true" />}
      {startIcon && (
        <span className={styles.icon} aria-hidden="true">
          {startIcon}
        </span>
      )}
      {children ?? label}
      {endIcon && (
        <span className={styles.icon} aria-hidden="true">
          {endIcon}
        </span>
      )}
    </button>
  );
});

Button.displayName = "Button";

export default Button;
