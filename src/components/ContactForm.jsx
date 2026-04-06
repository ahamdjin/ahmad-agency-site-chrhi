import React from "react";
import FadeIn from "./FadeIn";
import TextInput from "./TextInput";
import RadioInput from "./RadioInput";
import Button from "./Button";

const ContactForm = () => {
  return (
    <FadeIn>
      <form>
        <h2 className="font-display text-base font-semibold text-[var(--color-text)]">
          Book a strategy call
        </h2>
        <div className="isolate mt-6 -space-y-px rounded-2xl bg-[var(--color-surface-strong)]">
          <TextInput label="Name" name="name" autoComplete="name" />
          <TextInput
            label="Email"
            type="email"
            name="email"
            autoComplete="email"
          />
          <TextInput
            label="Company"
            name="company"
            autoComplete="organization"
          />
          <TextInput label="Phone" type="tel" name="phone" autoComplete="tel" />
          <TextInput label="Message" name="message" />
          <div className="border border-[var(--color-border)] px-6 py-8 first:rounded-t-2xl last:rounded-b-2xl">
            <fieldset>
              <legend className="text-base/6 text-[var(--color-muted)]">
                Monthly budget range
              </legend>
            </fieldset>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-8">
              <RadioInput label="$2k – $5k / mo" name="budget" value="2-5" />
              <RadioInput label="$5k – $10k / mo" name="budget" value="5-10" />
              <RadioInput label="$10k+ / mo" name="budget" value="10+" />
              <RadioInput label="Not sure yet" name="budget" value="unsure" />
            </div>
          </div>
        </div>
        <Button type="submit" className="mt-10">
          Request a call
        </Button>
      </form>
    </FadeIn>
  );
};

export default ContactForm;
