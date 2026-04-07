import Link from "next/link";
import clsx from "clsx";

const Button = ({ invert, href, className, children, ...props }) => {
  className = clsx(
    className,
    "inline-flex rounded-full px-4 py-2 text-sm font-semibold shadow-[0_14px_34px_rgba(22,23,27,0.08)] transition focus:outline-none focus:ring-4 focus:ring-[var(--color-ring)]",
    invert
      ? "bg-[var(--color-surface-strong)] text-[var(--color-text)] hover:bg-[var(--color-warm-soft)]"
      : "bg-[var(--color-accent)] text-[var(--color-text-inverse)] hover:bg-[var(--color-accent-deep)]"
  );

  let inner = <span>{children}</span>;
  if (href) {
    return (
      <Link href={href} className={className} {...props}>
        {inner}
      </Link>
    );
  }
  return (
    <button className={className} {...props}>
      {inner}
    </button>
  );
};

export default Button;
