"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CircleCheck } from "lucide-react";
import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { sendContact } from "@/actions/contact";
import { Button } from "@/components/ui/Button";
import type { FieldStatus } from "@/components/ui/Field";
import { IconNode } from "@/components/ui/IconNode";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import type { ContactFormContent } from "@/data/content";
import { contactSchema } from "@/lib/contactSchema";
import type { ContactFormValues } from "@/lib/contactSchema";

interface ContactFormProps {
  content: ContactFormContent;
}

const panel =
  "rounded-card border border-border bg-white p-5 shadow-card md:p-8";

function stateOf(error?: { message?: string }): {
  status: FieldStatus;
  message?: string;
} {
  return error
    ? { status: "error", message: error.message }
    : { status: "default" };
}

export function ContactForm({ content }: ContactFormProps) {
  const { fields } = content;
  const [sent, setSent] = useState(false);
  const [failed, setFailed] = useState(false);
  const [isPending, startTransition] = useTransition();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      fullName: "",
      email: "",
      company: "",
      budget: "",
      details: "",
      hpCheck: "",
    },
  });

  const onSubmit = handleSubmit((values) => {
    setFailed(false);
    startTransition(async () => {
      const result = await sendContact(values);
      if (result.success) setSent(true);
      else setFailed(true);
    });
  });

  if (sent) {
    return (
      <div role="status" className={`${panel} flex flex-col gap-3`}>
        <IconNode icon={CircleCheck} variant="process" />
        <h3 className="font-display text-lg font-semibold leading-[1.3] text-ink-900 md:text-xl lg:text-2xl">
          {content.success.title}
        </h3>
        <p className="font-body text-sm leading-[1.6] text-slate-600 md:text-base lg:text-lg">
          {content.success.text}
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      aria-busy={isPending}
      className={`${panel} flex flex-col gap-4`}
    >
      <div className="grid gap-4 md:grid-cols-2">
        <Input
          id="fullName"
          label={fields.fullName.label}
          placeholder={fields.fullName.placeholder}
          autoComplete="name"
          required
          {...register("fullName")}
          {...stateOf(errors.fullName)}
        />
        <Input
          id="email"
          type="email"
          label={fields.email.label}
          placeholder={fields.email.placeholder}
          autoComplete="email"
          required
          {...register("email")}
          {...stateOf(errors.email)}
        />
      </div>

      <Input
        id="company"
        label={fields.company.label}
        placeholder={fields.company.placeholder}
        autoComplete="organization"
        {...register("company")}
        {...stateOf(errors.company)}
      />

      <div className="grid gap-4 md:grid-cols-2">
        <Select
          id="service"
          label={fields.service.label}
          placeholder={fields.service.placeholder}
          options={fields.service.options}
          required
          {...register("service")}
          {...stateOf(errors.service)}
        />
        <Input
          id="budget"
          label={fields.budget.label}
          placeholder={fields.budget.placeholder}
          {...register("budget")}
          {...stateOf(errors.budget)}
        />
      </div>

      <Textarea
        id="details"
        rows={6}
        label={fields.details.label}
        placeholder={fields.details.placeholder}
        required
        {...register("details")}
        {...stateOf(errors.details)}
      />

      <div aria-hidden="true" className="sr-only">
        <input
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("hpCheck")}
        />
      </div>

      {failed ? (
        <p role="alert" className="font-body text-sm leading-normal text-error">
          {content.error}
        </p>
      ) : null}

      <Button
        type="submit"
        variant="submit"
        fullWidthOnMobile
        disabled={isPending}
        className="self-start"
      >
        {isPending ? content.submittingLabel : content.submitLabel}
      </Button>

      <p className="font-body text-[13px] leading-normal text-slate-600">
        {content.note}
      </p>
    </form>
  );
}