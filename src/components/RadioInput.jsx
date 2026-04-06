const RadioInput = ({ label, ...props }) => {
  return (
    <label className="flex gap-x-3">
      <input
        type="radio"
        {...props}
        className="h-6 w-6 flex-none appearance-none rounded-full border border-[var(--color-border)] outline-none checked:border-[0.5rem] checked:border-[var(--color-accent)] focus-visible:ring-1 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2"
      />
      <span className="text-base/6 text-[var(--color-text)]">{label}</span>
    </label>
  );
};

export default RadioInput;
