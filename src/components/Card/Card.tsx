import { forwardRef, type HTMLAttributes } from "react";
import { cn } from "../../lib/cn";
import styles from "./Card.module.css";
export interface CardProps extends HTMLAttributes<HTMLDivElement> {}
export const Card = forwardRef<HTMLDivElement, CardProps>(function Card({ className, ...props }, ref) {
  return <div ref={ref} className={cn(styles.card, className)} {...props} />;
});
export const CardHeader = ({ className, ...props }: CardProps) => <div className={cn(styles.header, className)} {...props} />;
export const CardTitle = ({ className, ...props }: HTMLAttributes<HTMLHeadingElement>) => <h3 className={cn(styles.title, className)} {...props} />;
export const CardDescription = ({ className, ...props }: HTMLAttributes<HTMLParagraphElement>) => <p className={cn(styles.description, className)} {...props} />;
export const CardContent = ({ className, ...props }: CardProps) => <div className={cn(styles.content, className)} {...props} />;
export const CardFooter = ({ className, ...props }: CardProps) => <div className={cn(styles.footer, className)} {...props} />;
