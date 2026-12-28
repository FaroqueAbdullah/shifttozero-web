"use client";

import { startTransition, useActionState, useEffect, useRef, type FormEvent, type ReactNode } from "react";
import { Icon } from "@/components/atoms/Icon";
import type { FormState } from "@/lib/actions/submit";
import { cn } from "@/lib/utils";

type Action = (prev: FormState, formData: FormData) => Promise<FormState>;

type SubmissionFormProps = {
  action: Action;
  submitLabel: string;
  submitIcon: string;
  /** "solid": filled primary button. "outline": primary outline (Companies form in the design). */
  submitStyle?: "solid" | "outline";
  successTitle: string;
  successText: string;
  /** Render prop gets the field errors from the last submit. */
  children: (errors: Record<string, string[] | undefined>) => ReactNode;
};

/**
 * Wraps a Server Action form: anti-spam fields, pending state, error summary
 * and success message. Works without JavaScript (plain form post).
 */
export function SubmissionForm({
  action,
  submitLabel,
  submitIcon,
  submitStyle = "solid",
  successTitle,
  successText,
  children,
}: SubmissionFormProps) {
  const [state, formAction, pending] = useActionState(action, { status: "idle" });
  // Time the form became interactive, for the server-side bot check. Kept in a ref and added at
  // submit: a hidden input's value is rewritten from defaultValue whenever the form re-renders.
  const startedAt = useRef(0);
  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  if (state.status === "success") {
    return (
      <div
        role="status"
        className="flex flex-grow flex-col items-center justify-center rounded-lg bg-primary-container/15 p-8 text-center"
      >
        <Icon name="check_circle" filled className="mb-4 text-[48px] text-primary" />
        <p className="font-headline-md text-headline-md text-on-surface">{successTitle}</p>
        <p className="mt-2 font-body-md text-body-md text-on-surface-variant">{successText}</p>
      </div>
    );
  }

  const errors = state.status === "error" ? (state.fieldErrors ?? {}) : {};

  // Submitting through `action` alone makes React reset the form when the action ends, which
  // wipes what the person typed whenever the server rejects a field.
  // Dispatching from onSubmit skips that reset; `action` stays as the no-JavaScript fallback.
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    data.set("startedAt", String(startedAt.current));
    startTransition(() => formAction(data));
  };

  return (
    <form
      action={formAction}
      onSubmit={onSubmit}
      className="flex flex-grow flex-col gap-6"
      noValidate={false}
    >
      {state.status === "error" && (
        <p
          role="alert"
          className="rounded-lg bg-error-container px-4 py-3 font-body-md text-body-md text-on-error-container"
        >
          {state.message}
        </p>
      )}

      {children(errors)}

      {/* Anti-spam: honeypot (hidden from people) and form start time. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={`website-${submitLabel}`}>Website</label>
        <input
          id={`website-${submitLabel}`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          defaultValue=""
        />
      </div>
      {/* Only reaches the server as-is when JavaScript is off; onSubmit sets the real time. */}
      <input type="hidden" name="startedAt" defaultValue="0" />

      <div className="mt-auto pt-4">
        <button
          type="submit"
          disabled={pending}
          className={cn(
            "flex w-full items-center justify-center gap-2 rounded-lg px-6 py-3.5 font-label-md text-label-md transition-all disabled:opacity-60",
            submitStyle === "solid"
              ? "bg-primary text-on-primary hover:bg-primary-container hover:text-on-primary-container"
              : "border-2 border-primary text-primary hover:bg-primary/5",
          )}
        >
          {pending ? "Sending…" : submitLabel}
          <Icon
            name={pending ? "progress_activity" : submitIcon}
            className={cn("text-[20px]", pending && "animate-spin")}
          />
        </button>
      </div>
    </form>
  );
}
