"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, XCircle } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionary";
import { validateInquiryForm, type FieldErrors } from "@/lib/validation";
import { inquiryService } from "@/services/inquiryService";
import { contactService } from "@/services/contactService";
import { cn } from "@/lib/utils";

type Status = "idle" | "submitting" | "success" | "error";

interface Props {
  dict: Dictionary;
  mode: "product" | "contact";
  productName?: string;
  productSlug?: string;
}

const initialValues = {
  company: "",
  country: "",
  phone: "",
  whatsapp: "",
  email: "",
  message: "",
};

export function InquiryForm({ dict, mode, productName, productSlug }: Props) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");

  function update<K extends keyof typeof initialValues>(key: K, value: string) {
    setValues((prev) => ({ ...prev, [key]: value }));
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();

    const fieldErrors = validateInquiryForm(values, {
      required: dict.form.required,
      invalidEmail: dict.form.invalidEmail,
      invalidPhone: dict.form.invalidPhone,
      tooShort: dict.form.tooShort,
    });
    setErrors(fieldErrors);

    if (Object.keys(fieldErrors).length > 0) {
      return;
    }

    setStatus("submitting");

    const result =
      mode === "product"
        ? await inquiryService.submit({ ...values, productName, productSlug })
        : await contactService.submit(values);

    if (result.success) {
      setStatus("success");
      setValues(initialValues);
    } else {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="flex flex-col items-center gap-3 rounded-xl border border-brand-green/30 bg-brand-green-light px-6 py-12 text-center">
        <CheckCircle2 className="h-10 w-10 text-brand-green" aria-hidden />
        <h3 className="text-lg font-semibold text-brand-ink">{dict.form.successTitle}</h3>
        <p className="max-w-sm text-sm text-brand-muted">{dict.form.successBody}</p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-2 text-sm font-semibold text-brand-green underline-offset-2 hover:underline"
        >
          {dict.common.tryAgain}
        </button>
      </div>
    );
  }

  const inputClass = (field: string) =>
    cn(
      "h-11 w-full rounded-md border bg-white px-3.5 text-sm text-brand-ink placeholder:text-brand-muted focus:border-brand-green",
      errors[field] ? "border-red-400" : "border-brand-border",
    );

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      {mode === "product" && productName ? (
        <div className="rounded-md border border-brand-border bg-brand-gray/60 px-4 py-3">
          <p className="text-xs font-semibold uppercase tracking-wide text-brand-muted">
            {dict.form.inquiryAbout}
          </p>
          <p className="mt-1 text-sm font-semibold text-brand-ink">{productName}</p>
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="company" className="mb-1.5 block text-sm font-medium text-brand-ink">
            {dict.form.company} <span className="text-red-500">*</span>
          </label>
          <input
            id="company"
            name="company"
            type="text"
            value={values.company}
            onChange={(e) => update("company", e.target.value)}
            placeholder={dict.form.companyPlaceholder}
            className={inputClass("company")}
            aria-invalid={Boolean(errors.company)}
            aria-describedby={errors.company ? "company-error" : undefined}
          />
          {errors.company ? (
            <p id="company-error" className="mt-1 text-xs text-red-500">
              {errors.company}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="country" className="mb-1.5 block text-sm font-medium text-brand-ink">
            {dict.form.country} <span className="text-red-500">*</span>
          </label>
          <input
            id="country"
            name="country"
            type="text"
            value={values.country}
            onChange={(e) => update("country", e.target.value)}
            placeholder={dict.form.countryPlaceholder}
            className={inputClass("country")}
            aria-invalid={Boolean(errors.country)}
            aria-describedby={errors.country ? "country-error" : undefined}
          />
          {errors.country ? (
            <p id="country-error" className="mt-1 text-xs text-red-500">
              {errors.country}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-brand-ink">
            {dict.form.phone} <span className="text-red-500">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={values.phone}
            onChange={(e) => update("phone", e.target.value)}
            placeholder="+1 234 567 8900"
            className={inputClass("phone")}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "phone-error" : undefined}
          />
          {errors.phone ? (
            <p id="phone-error" className="mt-1 text-xs text-red-500">
              {errors.phone}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="whatsapp" className="mb-1.5 block text-sm font-medium text-brand-ink">
            {dict.form.whatsapp}
          </label>
          <input
            id="whatsapp"
            name="whatsapp"
            type="tel"
            value={values.whatsapp}
            onChange={(e) => update("whatsapp", e.target.value)}
            placeholder="+1 234 567 8900"
            className={inputClass("whatsapp")}
            aria-invalid={Boolean(errors.whatsapp)}
          />
          {errors.whatsapp ? <p className="mt-1 text-xs text-red-500">{errors.whatsapp}</p> : null}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-brand-ink">
            {dict.form.email} <span className="text-red-500">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={values.email}
            onChange={(e) => update("email", e.target.value)}
            placeholder="you@company.com"
            className={inputClass("email")}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
          {errors.email ? (
            <p id="email-error" className="mt-1 text-xs text-red-500">
              {errors.email}
            </p>
          ) : null}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-brand-ink">
            {dict.form.message} <span className="text-red-500">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            value={values.message}
            onChange={(e) => update("message", e.target.value)}
            placeholder={dict.form.messagePlaceholder}
            className={cn(
              "w-full resize-none rounded-md border bg-white px-3.5 py-2.5 text-sm text-brand-ink placeholder:text-brand-muted focus:border-brand-green",
              errors.message ? "border-red-400" : "border-brand-border",
            )}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "message-error" : undefined}
          />
          {errors.message ? (
            <p id="message-error" className="mt-1 text-xs text-red-500">
              {errors.message}
            </p>
          ) : null}
        </div>
      </div>

      {status === "error" ? (
        <div className="flex items-start gap-2 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          <XCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
          <div>
            <p className="font-semibold">{dict.form.errorTitle}</p>
            <p>{dict.form.errorBody}</p>
          </div>
        </div>
      ) : null}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-md bg-brand-green px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-green-dark disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
            {dict.form.submitting}
          </>
        ) : (
          dict.form.submit
        )}
      </button>
    </form>
  );
}
