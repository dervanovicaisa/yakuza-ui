import { forwardRef } from "react";
import * as RadioGroupPrimitive from "@radix-ui/react-radio-group";
import { cn } from "../../lib/cn";
import styles from "./RadioGroup.module.css";

export interface RadioGroupProps extends RadioGroupPrimitive.RadioGroupProps {}
export interface RadioGroupItemProps extends RadioGroupPrimitive.RadioGroupItemProps {}

export const RadioGroup = forwardRef<HTMLDivElement, RadioGroupProps>(
  function RadioGroup({ className, ...props }, ref) {
    return <RadioGroupPrimitive.Root ref={ref} className={cn(styles.group, className)} {...props} />;
  }
);
RadioGroup.displayName = "RadioGroup";

export const RadioGroupItem = forwardRef<HTMLButtonElement, RadioGroupItemProps>(
  function RadioGroupItem({ className, ...props }, ref) {
    return (
      <RadioGroupPrimitive.Item ref={ref} className={cn(styles.item, className)} {...props}>
        <RadioGroupPrimitive.Indicator className={styles.indicator} />
      </RadioGroupPrimitive.Item>
    );
  }
);
RadioGroupItem.displayName = "RadioGroupItem";
