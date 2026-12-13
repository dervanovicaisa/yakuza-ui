import type { HTMLAttributes, ReactNode } from "react";
import clsx from "clsx";
import styles from "./Card.module.css";

export interface CardProps
  extends Omit<HTMLAttributes<HTMLElement>, "children" | "className" | "title"> {
  /** Optional card heading. */
  title?: ReactNode;
  /** Optional muted text below the title. */
  description?: ReactNode;
  /** Content rendered below the optional heading. */
  children?: ReactNode;
  /** Additional classes applied to the card. */
  className?: string;
}

function Card({ title, description, children, className, ...rest }: CardProps) {
  return (
    <article {...rest} className={clsx(styles.root, className)}>
      {(title || description) && (
        <header className={styles.header}>
          {title && <h2 className={styles.title}>{title}</h2>}
          {description && <p className={styles.description}>{description}</p>}
        </header>
      )}
      {children}
    </article>
  );
}

Card.displayName = "Card";

export default Card;
