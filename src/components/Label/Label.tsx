import { forwardRef } from "react";
import * as LabelPrimitive from "@radix-ui/react-label";
import { cn } from "../../lib/cn";
import styles from "./Label.module.css";

export interface LabelProps extends LabelPrimitive.LabelProps {}

const Label = forwardRef<HTMLLabelElement, LabelProps>(
  function Label({ className, ...props }, ref) {
    return <LabelPrimitive.Root {...props} ref={ref} className={cn(styles.root, className)} />;
  }
);
Label.displayName = "Label";
export default Label;
