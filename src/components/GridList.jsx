import FadeIn, { FadeInStagger } from "./FadeIn";
import clsx from "clsx";
import Border from "./Border";

export function GridList({ className, children }) {
  return (
    <FadeInStagger>
      <ul
        role="list"
        className={clsx(
          "grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3",
          className
        )}
      >
        {children}
      </ul>
    </FadeInStagger>
  );
}

export function GridListItem({ title, children, className, invert = false }) {
  return (
    <li
      className={clsx(
        "text-base",
        invert
          ? "text-[var(--color-text-inverse-muted)] before:bg-[var(--color-text-inverse)] after:bg-[var(--color-accent-border)]"
          : "text-[var(--color-muted)] before:bg-[var(--color-text)] after:bg-[var(--color-border)]",
        className
      )}
    >
      <FadeIn>
        <Border position="left" className="pl-8" invert={invert}>
          <strong
            className={clsx(
              "font-semibold",
              invert
                ? "text-[var(--color-text-inverse)]"
                : "text-[var(--color-text)]"
            )}
          >
            {title}.
          </strong>{" "}
          {children}
        </Border>
      </FadeIn>
    </li>
  );
}
