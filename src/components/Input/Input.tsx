import type { ReactNode } from "react";
import clsx from "clsx";
import styles from "./Input.module.css";

export interface InputProps {
  error?: boolean;
  disabled?: boolean;
  helperText?: ReactNode;
  startIcon?: ReactNode;
  endIcon?: ReactNode;
  value?: string | number;
  size?: string;
  fullwidth?: boolean;
  multline?: boolean;
  row?: number | string;
}

function Input({
  error,
  disabled,
  helperText,
  startIcon,
  endIcon,
  value,
  size,
  fullwidth,
  multline,
  row,
}: InputProps) {
  const classes = clsx(
    styles.control,
    error && styles.error,
    size && styles[`size${size.charAt(0).toUpperCase()}${size.slice(1)}`],
    fullwidth && styles.fullWidth,
    multline && styles.multiline,
    startIcon && styles.withStartIcon,
    endIcon && styles.withEndIcon
  );

  return (
    <div
      className={clsx(
        styles.root,
        fullwidth ? styles.fullWidth : styles.fixedWidth
      )}
    >
      <div className={styles.controlWrap}>
        {row && multline ? (
          <textarea
            rows={Number(row)}
            placeholder="Placeholder"
            className={classes}
            disabled={disabled}
          />
        ) : (
          <input
            placeholder="Placeholder"
            defaultValue={value}
            className={classes}
            disabled={disabled}
          />
        )}
        {startIcon ? (
          <span className={styles.startIcon} aria-hidden="true">
            {startIcon}
          </span>
        ) : null}
        {endIcon ? (
          <span className={styles.endIcon} aria-hidden="true">
            {endIcon}
          </span>
        ) : null}
      </div>
      {helperText && (
        <span
          className={clsx(styles.helperText, error && styles.helperTextError)}
        >
          {helperText}
        </span>
      )}
    </div>
  );
}

export default Input;
