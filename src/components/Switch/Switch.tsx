import { forwardRef } from "react";
import * as SwitchPrimitive from "@radix-ui/react-switch";
import { cn } from "../../lib/cn";
import styles from "./Switch.module.css";

export interface SwitchProps extends SwitchPrimitive.SwitchProps {}
const Switch = forwardRef<HTMLButtonElement, SwitchProps>(
  function Switch({ className, ...props }, ref) {
    return (
      <SwitchPrimitive.Root ref={ref} className={cn(styles.root, className)} {...props}>
        <SwitchPrimitive.Thumb className={styles.thumb} />
      </SwitchPrimitive.Root>
    );
  }
);
Switch.displayName = "Switch";
export default Switch;
