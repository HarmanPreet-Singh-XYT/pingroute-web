"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { buildIssueUrl } from "@/lib/github-issue";
import { useTranslation } from 'react-i18next';

export type IssueField = {
  name: string;
  label: string;
  type: "text" | "textarea" | "select";
  placeholder?: string;
  required?: boolean;
  options?: string[];
  rows?: number;
};

export default function IssueForm({
  fields,
  labels,
  buildTitle,
  buildBody,
  submitLabel = "Open GitHub Issue",
}: {
  fields: IssueField[];
  labels?: string[];
  buildTitle: (values: Record<string, string>) => string;
  buildBody: (values: Record<string, string>) => string;
  submitLabel?: string;
}) {
  const { t } = useTranslation();
  const [values, setValues] = useState<Record<string, string>>(() =>
    Object.fromEntries(fields.map((f) => [f.name, f.options?.[0] ?? ""]))
  );

  const handleChange = (name: string, value: string) => {
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const url = buildIssueUrl({
      title: buildTitle(values),
      body: buildBody(values),
      labels,
    });
    window.open(url, "_blank", "noreferrer");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-border bg-surface p-6 sm:p-8"
    >
      <div className="flex flex-col gap-5">
        {fields.map((field) => (
          <div key={field.name}>
            <label
              htmlFor={field.name}
              className="mb-1.5 block text-sm font-medium"
            >
              {field.label}
              {field.required && <span className="text-accent"> *</span>}
            </label>
            {field.type === t('issueformTextarea') ? (
              <textarea
                id={field.name}
                required={field.required}
                placeholder={field.placeholder}
                rows={field.rows ?? 5}
                value={values[field.name] ?? ""}
                onChange={(e) => handleChange(field.name, e.target.value)}
                className="w-full resize-y rounded-lg border border-border bg-surface-2 px-3.5 py-2.5 text-sm outline-none transition focus:border-accent"
              />
            ) : field.type === t('issueformSelect') ? (
              <select
                id={field.name}
                value={values[field.name] ?? ""}
                onChange={(e) => handleChange(field.name, e.target.value)}
                className="w-full rounded-lg border border-border bg-surface-2 px-3.5 py-2.5 text-sm outline-none transition focus:border-accent"
              >
                {field.options?.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            ) : (
              <input
                id={field.name}
                type="text"
                required={field.required}
                placeholder={field.placeholder}
                value={values[field.name] ?? ""}
                onChange={(e) => handleChange(field.name, e.target.value)}
                className="w-full rounded-lg border border-border bg-surface-2 px-3.5 py-2.5 text-sm outline-none transition focus:border-accent"
              />
            )}
          </div>
        ))}
      </div>

      <button
        type="submit"
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-[#04211f] transition hover:bg-accent-2 sm:w-auto"
      >
        {submitLabel}
        <ArrowUpRight className="h-4 w-4" />
      </button>
      <p className="mt-3 text-xs text-muted">{t('opensAPreFilledGithub')}</p>
    </form>
  );
}
