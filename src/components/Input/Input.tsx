import {
  forwardRef,
  useId,
  type AriaAttributes,
  type ChangeEventHandler,
  type ForwardedRef,
  type InputHTMLAttributes,
  type ReactNode,
  type TextareaHTMLAttributes,
} from "react";
import clsx from "clsx";
import styles from "./Input.module.css";

/** Supported Input sizes. */
export type InputSize = "sm" | "md" | "lg";

export interface InputProps
  extends Omit<
    InputHTMLAttributes<HTMLInputElement>,
    | "aria-describedby"
    | "aria-invalid"
    | "className"
    | "defaultValue"
    | "onChange"
    | "size"
    | "value"
  > {
  /** Accessible label associated with the form control. */
  label?: ReactNode;
  /** Supporting text rendered below the control. */
  helperText?: ReactNode;
  /** Marks the control as invalid for assistive technology and styling. */
  error?: boolean;
  /** Uses a textarea instead of a single-line input. */
  multiline?: boolean;
  /** Number of visible text rows when multiline is enabled; defaults to 4. */
  rows?: number;
  /** Input height; defaults to `md`. */
  size?: InputSize;
  /** Expands the input wrapper to the width of its container. */
  fullWidth?: boolean;
  /** Icon rendered inside the leading edge of the control. */
  startIcon?: ReactNode;
  /** Icon rendered inside the trailing edge of the control. */
  endIcon?: ReactNode;
  /** Additional classes applied to the native input or textarea. */
  className?: string;
  /** Controlled field value. */
  value?: string | number | readonly string[];
  /** Initial value for an uncontrolled field. */
  defaultValue?: string | number | readonly string[];
  /** Change handler for either the input or textarea element. */
  onChange?: ChangeEventHandler<HTMLInputElement | HTMLTextAreaElement>;
  /** Existing description IDs to combine with the helper text ID. */
  "aria-describedby"?: string;
  /** Explicit invalid state, overridden to true when `error` is true. */
  "aria-invalid"?: AriaAttributes["aria-invalid"];
}

const sizeClasses: Record<InputSize, string> = {
  sm: styles.sizeSm,
  md: styles.sizeMd,
  lg: styles.sizeLg,
};

const Input = forwardRef<
  HTMLInputElement | HTMLTextAreaElement,
  InputProps
>(function Input(
  {
    label,
    helperText,
    error = false,
    multiline = false,
    rows = 4,
    size = "md",
    fullWidth = false,
    startIcon,
    endIcon,
    className,
    id,
    type = "text",
    disabled,
    value,
    defaultValue,
    onChange,
    "aria-describedby": describedBy,
    "aria-invalid": ariaInvalid,
    ...rest
  },
  ref
) {
  const generatedId = useId();
  const controlId = id ?? generatedId;
  const helperId = helperText ? `${controlId}-description` : undefined;
  const describedByIds = [describedBy, helperId].filter(Boolean).join(" ") || undefined;
  const controlClass = clsx(
    styles.control,
    sizeClasses[size],
    error && styles.error,
    multiline && styles.multiline,
    startIcon && styles.withStartIcon,
    endIcon && styles.withEndIcon,
    className
  );
  const accessibilityProps = {
    "aria-describedby": describedByIds,
    "aria-invalid": error || ariaInvalid || undefined,
    "aria-disabled": disabled || undefined,
    disabled,
    id: controlId,
    onChange,
    value,
    defaultValue,
    ...rest,
  };

  return (
    <div
      className={clsx(
        styles.root,
        fullWidth ? styles.fullWidth : styles.fixedWidth
      )}
    >
      {label && (
        <label className={styles.label} htmlFor={controlId}>
          {label}
        </label>
      )}
      <div className={styles.controlWrap}>
        {multiline ? (
          <textarea
            {...(accessibilityProps as TextareaHTMLAttributes<HTMLTextAreaElement>)}
            rows={rows}
            className={controlClass}
            ref={ref as ForwardedRef<HTMLTextAreaElement>}
          />
        ) : (
          <input
            {...accessibilityProps}
            type={type}
            className={controlClass}
            ref={ref as ForwardedRef<HTMLInputElement>}
          />
        )}
        {startIcon && (
          <span className={styles.startIcon} aria-hidden="true">
            {startIcon}
          </span>
        )}
        {endIcon && (
          <span className={styles.endIcon} aria-hidden="true">
            {endIcon}
          </span>
        )}
      </div>
      {helperText && (
        <p
          className={clsx(
            styles.helperText,
            error && styles.helperTextError
          )}
          id={helperId}
        >
          {helperText}
        </p>
      )}
    </div>
  );
});

Input.displayName = "Input";

export default Input;
