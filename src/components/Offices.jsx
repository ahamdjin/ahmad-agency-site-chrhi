import clsx from "clsx";

function Office({ name, children, invert = false }) {
  return (
    <address
      className={clsx(
        "text-sm not-italic",
        invert ? "text-neutral-300" : "text-[var(--color-muted)]"
      )}
    >
      <strong className={invert ? "text-white" : "text-[var(--color-text)]"}>
        {name}
      </strong>
      <br />
      {children}
    </address>
  );
}

const Offices = ({ invert = false, ...props }) => {
  return (
    <ul role="list" {...props}>
      <li>
        <Office name="Remote" invert={invert}>
          Serving North America
          <br />
          By appointment only
        </Office>
      </li>
      <li>
        <Office name="Pakistan" invert={invert}>
          Karachi
          <br />
          Studio hours: Mon to Fri
        </Office>
      </li>
    </ul>
  );
};

export default Offices;
