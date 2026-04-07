import clsx from "clsx";
import Link from "next/link";

const Logo = ({
  invert,
  href,
  className,
  children,
  ...props
}) => {
  className = clsx(
    className,
    invert
      ? "text-[var(--color-text-inverse)] hover:text-[var(--color-warm-soft)]"
      : "text-[var(--color-text)] hover:text-[var(--color-accent)]"
  );
  const inner = <span className="relative">{children}</span>;
  if (href) {
    return (
      <Link href={href} className={className} {...props}>
        {inner}
      </Link>
    );
  }
  return (
    <h2
      className={clsx(
        "cursor-pointer text-2xl font-semibold duration-300",
        className
      )}
      {...props}
    >
      {inner}
    </h2>
  );
};

export default Logo;
