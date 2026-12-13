import type { HTMLAttributes } from "react";
import { cn } from "../../lib/cn";
import styles from "./Skeleton.module.css";
export interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {}
export default function Skeleton({ className, ...props }: SkeletonProps) {
  return <div aria-hidden="true" className={cn(styles.root, className)} {...props} />;
}
