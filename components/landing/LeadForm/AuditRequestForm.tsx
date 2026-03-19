"use client";

import * as React from "react";
import { z } from "zod";

const trafficOptions = [
  "Google Ads",
  "Meta Ads",
  "TikTok Ads",
  "Other",
] as const;

const monthlySpendOptions = ["€10k–€30k", "€30k–€70k", "€70k–€150k", "€150k+"] as const;
const shopifyOptions = ["Shopify", "Other", "Not sure"] as const;

const schema = z.object({
  fullName: z.string().min(2, "Please enter your full name."),
  email: z.string().email("Please enter a valid work email."),
  company: z.string().min(2, "Please enter your company name."),
  website: z.string().url("Please enter a valid website URL (including https://)."),
  trafficSources: z
    .array(z.enum(trafficOptions as unknown as [string, ...string[]]))
    .min(1, "Select at least one traffic source.")
    .max(3, "Select up to 3 traffic sources."),
  monthlySpend: z.enum(monthlySpendOptions as unknown as [string, ...string[]]),
  platform: z.enum(shopifyOptions as unknown as [string, ...string[]]),
  notes: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

const initialValues: FormValues = {
  fullName: "",
  email: "",
  company: "",
  website: "",
  trafficSources: [],
  monthlySpend: monthlySpendOptions[0],
  platform: shopifyOptions[0],
  notes: "",
};

export function AuditRequestForm() {
  const [values, setValues] = React.useState<FormValues>(initialValues);
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const [status, setStatus] = React.useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [submitMessage, setSubmitMessage] = React.useState<string>("");

  const canSelectMore = values.trafficSources.length < 3;

  function toggleTrafficSource(source: (typeof trafficOptions)[number]) {
    setValues((prev) => {
      const exists = prev.trafficSources.includes(source);
      if (exists) {
        return { ...prev, trafficSources: prev.trafficSources.filter((s) => s !== source) };
      }
      if (!canSelectMore) return prev;
      return { ...prev, trafficSources: [...prev.trafficSources, source] };
    });
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrors({});
    setSubmitMessage("");
    setStatus("submitting");

    const parsed = schema.safeParse(values);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const path = issue.path[0];
        if (typeof path === "string") fieldErrors[path] = issue.message;
      }
      setErrors(fieldErrors);
      setStatus("idle");
      return;
    }

    try {
      const res = await fetch("/api/audit-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      if (!res.ok) {
        throw new Error("Request failed");
      }

      setStatus("success");
      setSubmitMessage("Submitted. Next, Dinky will review your request and follow up with the details needed to deliver your audit.");
    } catch {
      setStatus("error");
      setSubmitMessage("Something went wrong. Please try again in a moment.");
    }
  }

  if (status === "success") {
    return (
      <div className="lead-card">
        <div className="lead-top">Audit request</div>
        <div className="lead-body">
          <div className="lead-success-title">Request received</div>
          <div className="lead-success-copy">{submitMessage}</div>
        </div>
        <style jsx>{styles}</style>
      </div>
    );
  }

  return (
    <div className="lead-card">
      <div className="lead-top">Free audit - no obligation</div>
      <form onSubmit={onSubmit} className="lead-body">
        <h3 className="lead-title">Request your free audit</h3>
        <p className="lead-copy">
          Tell us up to 3 traffic sources. Dinky will diagnose what&rsquo;s driving performance issues and send actionable recommendations with no obligations.
        </p>

        <div className="lead-grid">
          <div className="field-wrap">
            <label className="field-label" htmlFor="fullName">Full name</label>
            <input
              id="fullName"
              name="fullName"
              placeholder="Your name"
              value={values.fullName}
              onChange={(e) => setValues((p) => ({ ...p, fullName: e.target.value }))}
              autoComplete="name"
              aria-invalid={Boolean(errors.fullName)}
              className="field-control"
            />
            {errors.fullName ? (
              <div className="field-error">{errors.fullName}</div>
            ) : null}
          </div>

          <div className="field-wrap">
            <label className="field-label" htmlFor="email">Work email</label>
            <input
              id="email"
              name="email"
              placeholder="name@company.com"
              value={values.email}
              onChange={(e) => setValues((p) => ({ ...p, email: e.target.value }))}
              autoComplete="email"
              aria-invalid={Boolean(errors.email)}
              className="field-control"
            />
            {errors.email ? <div className="field-error">{errors.email}</div> : null}
          </div>

          <div className="field-wrap">
            <label className="field-label" htmlFor="company">Company</label>
            <input
              id="company"
              name="company"
              placeholder="Company"
              value={values.company}
              onChange={(e) => setValues((p) => ({ ...p, company: e.target.value }))}
              autoComplete="organization"
              aria-invalid={Boolean(errors.company)}
              className="field-control"
            />
            {errors.company ? (
              <div className="field-error">{errors.company}</div>
            ) : null}
          </div>

          <div className="field-wrap">
            <label className="field-label" htmlFor="website">Website URL</label>
            <input
              id="website"
              name="website"
              placeholder="https://…"
              value={values.website}
              onChange={(e) => setValues((p) => ({ ...p, website: e.target.value }))}
              autoComplete="url"
              aria-invalid={Boolean(errors.website)}
              className="field-control"
            />
            {errors.website ? (
              <div className="field-error">{errors.website}</div>
            ) : null}
          </div>
        </div>

        <div className="section-block">
          <label className="field-label">What traffic sources do you want audited? (up to 3)</label>
          <div className="source-grid">
            {trafficOptions.map((source) => {
              const checked = values.trafficSources.includes(source);
              const disabled = !checked && !canSelectMore;
              return (
                <label
                  key={source}
                  className={`source-chip ${checked ? "source-chip--active" : ""} ${disabled ? "source-chip--disabled" : ""}`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    disabled={disabled}
                    onChange={() => toggleTrafficSource(source)}
                    aria-label={source}
                    className="source-check"
                  />
                  <span>{source}</span>
                </label>
              );
            })}
          </div>
          {errors.trafficSources ? (
            <div className="field-error">{errors.trafficSources}</div>
          ) : null}
        </div>

        <div className="lead-grid">
          <div className="field-wrap">
            <label className="field-label" htmlFor="monthlySpend">Monthly ad spend range</label>
            <select
              id="monthlySpend"
              value={values.monthlySpend}
              onChange={(e) => setValues((p) => ({ ...p, monthlySpend: e.target.value as FormValues["monthlySpend"] }))}
              className="field-control"
            >
              {monthlySpendOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div className="field-wrap">
            <label className="field-label" htmlFor="platform">Shopify / e-commerce platform</label>
            <select
              id="platform"
              value={values.platform}
              onChange={(e) => setValues((p) => ({ ...p, platform: e.target.value as FormValues["platform"] }))}
              className="field-control"
            >
              {shopifyOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="section-block">
          <label className="field-label" htmlFor="notes">Any notes for your audit (optional)</label>
          <textarea
            id="notes"
            name="notes"
            placeholder="e.g., ROAS dropped after a tracking change, creative fatigue, or conversion rate issues."
            value={values.notes}
            onChange={(e) => setValues((p) => ({ ...p, notes: e.target.value }))}
            className="field-control textarea-control"
          />
        </div>

        {status === "error" && submitMessage ? (
          <div className="mt-4 text-sm text-rose-400">{submitMessage}</div>
        ) : null}

        <div className="legal">
          By submitting, you agree to be contacted about your audit request. No contract. No obligation.
        </div>

        <div className="cta-row">
          <button
            type="submit"
            disabled={status === "submitting"}
            className="cta-btn"
          >
            {status === "submitting" ? "Submitting…" : "Get my free audit"}
          </button>
        </div>
      </form>
      <style jsx>{styles}</style>
    </div>
  );
}

const styles = `
  .lead-card {
    border: 1.5px solid #d5cde9;
    border-radius: 28px;
    background: #ffffff;
    box-shadow: 0 20px 46px rgba(76, 58, 131, 0.14);
    overflow: hidden;
    color: #23232e;
  }

  .lead-top {
    background: linear-gradient(90deg, #eef0ff 0%, #f6f1ff 45%, #ebfff6 100%);
    color: #5d5f6f;
    font-size: 11px;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    font-weight: 700;
    padding: 12px 24px;
  }

  .lead-body {
    padding: 24px;
  }

  .lead-title {
    margin: 0;
    font-size: clamp(28px, 3.1vw, 38px);
    line-height: 1.05;
    letter-spacing: -0.03em;
    color: #23232e;
  }

  .lead-copy {
    margin: 12px 0 0;
    color: #5d5f6f;
    font-size: 15px;
    line-height: 1.65;
  }

  .lead-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 14px;
    margin-top: 16px;
  }

  .field-wrap {
    display: grid;
    gap: 8px;
  }

  .field-label {
    font-size: 13px;
    font-weight: 600;
    line-height: 1.2;
    color: #3f4453;
  }

  .field-control {
    width: 100%;
    height: 44px;
    border-radius: 12px;
    border: 1.5px solid #cfc7e5;
    background: #f8f6ff;
    color: #23232e;
    font-size: 15px;
    padding: 0 12px;
    outline: none;
    transition: border-color 0.15s ease, box-shadow 0.15s ease;
  }

  .field-control::placeholder {
    color: #808596;
  }

  .field-control:focus {
    border-color: #9f82e4;
    box-shadow: 0 0 0 3px rgba(170, 140, 255, 0.24);
  }

  .textarea-control {
    min-height: 112px;
    height: auto;
    resize: vertical;
    padding-top: 10px;
  }

  .section-block {
    margin-top: 16px;
    display: grid;
    gap: 8px;
  }

  .source-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
  }

  .source-chip {
    display: flex;
    align-items: center;
    gap: 10px;
    border-radius: 12px;
    border: 1.5px solid #d8d0ed;
    background: #faf8ff;
    color: #343a49;
    padding: 10px 12px;
    cursor: pointer;
    transition: border-color 0.15s ease, background 0.15s ease, transform 0.15s ease;
    font-size: 14px;
    font-weight: 500;
  }

  .source-chip:hover {
    transform: translateY(-1px);
  }

  .source-chip--active {
    border-color: #8d72dc;
    background: #f0eafe;
  }

  .source-chip--disabled {
    cursor: not-allowed;
    opacity: 0.6;
  }

  .source-check {
    width: 16px;
    height: 16px;
    accent-color: #7c5ed0;
  }

  .field-error {
    color: #d64d72;
    font-size: 12px;
    line-height: 1.35;
  }

  .legal {
    margin-top: 16px;
    border-radius: 12px;
    border: 1px solid #d8d0ed;
    background: #f8f4ff;
    color: #5d5f6f;
    font-size: 12px;
    line-height: 1.55;
    padding: 10px 12px;
  }

  .cta-row {
    margin-top: 16px;
  }

  .cta-btn {
    width: 100%;
    height: 48px;
    border-radius: 13px;
    border: 1.5px solid #bcb3d8;
    background: linear-gradient(90deg, #dffceb 0%, #ecf0ff 52%, #ebe4ff 100%);
    color: #23232e;
    font-size: 16px;
    font-weight: 700;
    cursor: pointer;
    transition: transform 0.15s ease, filter 0.15s ease;
  }

  .cta-btn:hover {
    transform: translateY(-1px);
    filter: brightness(0.99);
  }

  .cta-btn:disabled {
    opacity: 0.72;
    cursor: not-allowed;
    transform: none;
  }

  .lead-success-title {
    margin: 0;
    font-size: 22px;
    line-height: 1.15;
    letter-spacing: -0.02em;
    font-weight: 700;
  }

  .lead-success-copy {
    margin-top: 10px;
    color: #5d5f6f;
    font-size: 15px;
    line-height: 1.65;
  }

  @media (max-width: 760px) {
    .lead-body {
      padding: 18px;
    }

    .lead-grid,
    .source-grid {
      grid-template-columns: 1fr;
      gap: 10px;
    }

    .lead-title {
      font-size: 31px;
    }
  }
`;

