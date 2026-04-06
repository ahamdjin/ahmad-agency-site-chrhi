import Link from "next/link";
import clsx from "clsx";

const Button = ({ invert, href, className, children, ...props }) => {
  className = clsx(
    className,
    "inline-flex rounded-full px-4 py-2 text-sm font-semibold transition",
    invert
      ? "bg-[var(--color-surface-strong)] text-[var(--color-text)] hover:bg-white"
      : "bg-[var(--color-accent)] text-white hover:bg-[#244843]"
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
