import { forwardRef } from "react";
import * as AvatarPrimitive from "@radix-ui/react-avatar";
import { cn } from "../../lib/cn";
import styles from "./Avatar.module.css";
export interface AvatarProps extends AvatarPrimitive.AvatarProps {}
export interface AvatarImageProps extends AvatarPrimitive.AvatarImageProps {}
export interface AvatarFallbackProps extends AvatarPrimitive.AvatarFallbackProps {}
export const Avatar = forwardRef<HTMLSpanElement, AvatarProps>(function Avatar({ className, ...props }, ref) {
  return <AvatarPrimitive.Root ref={ref} className={cn(styles.root, className)} {...props} />;
});
Avatar.displayName = "Avatar";
export const AvatarImage = forwardRef<HTMLImageElement, AvatarImageProps>(function AvatarImage({ className, ...props }, ref) {
  return <AvatarPrimitive.Image ref={ref} className={cn(styles.image, className)} {...props} />;
});
AvatarImage.displayName = "AvatarImage";
export const AvatarFallback = forwardRef<HTMLSpanElement, AvatarFallbackProps>(function AvatarFallback({ className, ...props }, ref) {
  return <AvatarPrimitive.Fallback ref={ref} className={cn(styles.fallback, className)} {...props} />;
});
AvatarFallback.displayName = "AvatarFallback";
