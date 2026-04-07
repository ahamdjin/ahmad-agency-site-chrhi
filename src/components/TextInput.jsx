import React, { useId } from "react";

const TextInput = ({ label, ...props }) => {
  const id = useId();
  return (
    <div className="group relative z-0 transition-all focus-within:z-10">
      <input
        type="text"
        id={id}
        {...props}
        placeholder=" "
        className="peer block w-full border border-[var(--color-border)] bg-transparent px-6 pb-4 pt-12 text-base/6 text-[var(--color-text)] ring-4 ring-transparent transition focus:border-[var(--color-accent)] focus:outline-none focus:ring-[var(--color-ring)] group-first:rounded-t-2xl group-last:rounded-b-2xl"
      />
      <label
        htmlFor={id}
        className="pointer-events-none absolute left-6 top-1/2 -mt-3 origin-left text-base/6 text-[var(--color-muted)] transition-all duration-200 peer-focus:-translate-y-4 peer-focus:scale-75 peer-focus:font-semibold peer-focus:text-[var(--color-text)] peer-[:not(:placeholder-shown)]:-translate-y-4 peer-[:not(:placeholder-shown)]:scale-75 peer-[:not(:placeholder-shown)]:font-semibold peer-[:not(:placeholder-shown)]:text-[var(--color-text)]"
      >
        {label}
      </label>
    </div>
  );
};

export default TextInput;
