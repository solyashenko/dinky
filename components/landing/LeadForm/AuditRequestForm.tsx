"use client";

import * as React from "react";
import { z } from "zod";

type Locale = "en" | "fr";

const trafficOptions = [
  "Google Ads",
  "Meta Ads",
  "TikTok Ads",
  "Other",
] as const;

const monthlySpendOptions = ["€10k–€30k", "€30k–€70k", "€70k–€150k", "€150k+"] as const;
const shopifyOptions = ["Shopify", "Other", "Not sure"] as const;

type TrafficSource = (typeof trafficOptions)[number];
type MonthlySpend = (typeof monthlySpendOptions)[number];
type Platform = (typeof shopifyOptions)[number];

type FormValues = {
  fullName: string;
  email: string;
  company: string;
  website: string;
  trafficSources: TrafficSource[];
  monthlySpend: MonthlySpend;
  platform: Platform;
  notes: string;
};

const formCopy = {
  en: {
    successTop: "Audit request",
    successTitle: "Request received",
    leadTop: "Free audit - no obligation",
    title: "Request your free audit",
    copy:
      "Tell us up to 3 traffic sources. Dinky will diagnose what is driving performance issues and send actionable recommendations with no obligations.",
    labels: {
      fullName: "Full name",
      email: "Work email",
      company: "Company",
      website: "Website URL",
      trafficSources: "What traffic sources do you want audited? (up to 3)",
      monthlySpend: "Monthly ad spend range",
      platform: "Shopify / e-commerce platform",
      notes: "Any notes for your audit (optional)",
    },
    placeholders: {
      fullName: "Your name",
      email: "name@company.com",
      company: "Company",
      website: "https://...",
      notes:
        "e.g., ROAS dropped after a tracking change, creative fatigue, or conversion rate issues.",
    },
    legal:
      "By submitting, you agree to be contacted about your audit request. No contract. No obligation.",
    submitIdle: "Get my free audit",
    submitBusy: "Submitting...",
    messages: {
      success:
        "Submitted. Next, Dinky will review your request and follow up with the details needed to deliver your audit.",
      error: "Something went wrong. Please try again in a moment.",
      requestFailed: "Request failed",
    },
    validation: {
      fullName: "Please enter your full name.",
      email: "Please enter a valid work email.",
      company: "Please enter your company name.",
      website: "Please enter a valid website URL (including https://).",
      trafficMin: "Select at least one traffic source.",
      trafficMax: "Select up to 3 traffic sources.",
    },
  },
  fr: {
    successTop: "Demande d'audit",
    successTitle: "Demande recue",
    leadTop: "Audit gratuit - sans engagement",
    title: "Demandez votre audit gratuit",
    copy:
      "Indiquez jusqu'a 3 sources de trafic. Dinky identifiera ce qui freine vos performances et vous enverra des recommandations actionnables, sans engagement.",
    labels: {
      fullName: "Nom complet",
      email: "Email professionnel",
      company: "Entreprise",
      website: "URL du site",
      trafficSources: "Quelles sources de trafic voulez-vous faire auditer ? (jusqu'a 3)",
      monthlySpend: "Budget publicitaire mensuel",
      platform: "Shopify / plateforme e-commerce",
      notes: "Notes pour votre audit (optionnel)",
    },
    placeholders: {
      fullName: "Votre nom",
      email: "nom@entreprise.com",
      company: "Entreprise",
      website: "https://...",
      notes:
        "ex. : le ROAS a baisse apres un changement de tracking, une fatigue creative, ou des soucis de conversion.",
    },
    legal:
      "En envoyant ce formulaire, vous acceptez d'etre contacte au sujet de votre demande d'audit. Aucun contrat. Aucun engagement.",
    submitIdle: "Recevoir mon audit gratuit",
    submitBusy: "Envoi en cours...",
    messages: {
      success:
        "Envoye. Dinky va maintenant examiner votre demande et revenir vers vous avec les informations necessaires pour realiser votre audit.",
      error: "Une erreur est survenue. Merci de reessayer dans un instant.",
      requestFailed: "Echec de la demande",
    },
    validation: {
      fullName: "Veuillez saisir votre nom complet.",
      email: "Veuillez saisir un email professionnel valide.",
      company: "Veuillez saisir le nom de votre entreprise.",
      website: "Veuillez saisir une URL valide, avec https://.",
      trafficMin: "Selectionnez au moins une source de trafic.",
      trafficMax: "Selectionnez jusqu'a 3 sources de trafic.",
    },
  },
} as const;

const trafficSourceLabels: Record<Locale, Record<TrafficSource, string>> = {
  en: {
    "Google Ads": "Google Ads",
    "Meta Ads": "Meta Ads",
    "TikTok Ads": "TikTok Ads",
    Other: "Other",
  },
  fr: {
    "Google Ads": "Google Ads",
    "Meta Ads": "Meta Ads",
    "TikTok Ads": "TikTok Ads",
    Other: "Autre",
  },
};

const platformLabels: Record<Locale, Record<Platform, string>> = {
  en: {
    Shopify: "Shopify",
    Other: "Other",
    "Not sure": "Not sure",
  },
  fr: {
    Shopify: "Shopify",
    Other: "Autre",
    "Not sure": "Je ne sais pas",
  },
};

function getSchema(copy: (typeof formCopy)[Locale]) {
  return z.object({
    fullName: z.string().min(2, copy.validation.fullName),
    email: z.string().email(copy.validation.email),
    company: z.string().min(2, copy.validation.company),
    website: z.string().url(copy.validation.website),
    trafficSources: z
      .array(z.enum(trafficOptions as unknown as [string, ...string[]]))
      .min(1, copy.validation.trafficMin)
      .max(3, copy.validation.trafficMax),
    monthlySpend: z.enum(monthlySpendOptions as unknown as [string, ...string[]]),
    platform: z.enum(shopifyOptions as unknown as [string, ...string[]]),
    notes: z.string().optional(),
  });
}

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

export function AuditRequestForm({ locale = "en" }: { locale?: Locale }) {
  const copy = formCopy[locale];
  const schema = React.useMemo(() => getSchema(copy), [copy]);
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
        throw new Error(copy.messages.requestFailed);
      }

      setStatus("success");
      setSubmitMessage(copy.messages.success);
    } catch {
      setStatus("error");
      setSubmitMessage(copy.messages.error);
    }
  }

  if (status === "success") {
    return (
      <div className="lead-card">
        <div className="lead-top">{copy.successTop}</div>
        <div className="lead-body">
          <div className="lead-success-title">{copy.successTitle}</div>
          <div className="lead-success-copy">{submitMessage}</div>
        </div>
        <style jsx>{styles}</style>
      </div>
    );
  }

  return (
    <div className="lead-card">
      <div className="lead-top">{copy.leadTop}</div>
      <form onSubmit={onSubmit} className="lead-body">
        <h3 className="lead-title">{copy.title}</h3>
        <p className="lead-copy">{copy.copy}</p>

        <div className="lead-grid">
          <div className="field-wrap">
            <label className="field-label" htmlFor="fullName">{copy.labels.fullName}</label>
            <input
              id="fullName"
              name="fullName"
              placeholder={copy.placeholders.fullName}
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
            <label className="field-label" htmlFor="email">{copy.labels.email}</label>
            <input
              id="email"
              name="email"
              placeholder={copy.placeholders.email}
              value={values.email}
              onChange={(e) => setValues((p) => ({ ...p, email: e.target.value }))}
              autoComplete="email"
              aria-invalid={Boolean(errors.email)}
              className="field-control"
            />
            {errors.email ? <div className="field-error">{errors.email}</div> : null}
          </div>

          <div className="field-wrap">
            <label className="field-label" htmlFor="company">{copy.labels.company}</label>
            <input
              id="company"
              name="company"
              placeholder={copy.placeholders.company}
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
            <label className="field-label" htmlFor="website">{copy.labels.website}</label>
            <input
              id="website"
              name="website"
              placeholder={copy.placeholders.website}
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
          <label className="field-label">{copy.labels.trafficSources}</label>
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
                    aria-label={trafficSourceLabels[locale][source]}
                    className="source-check"
                  />
                  <span>{trafficSourceLabels[locale][source]}</span>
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
            <label className="field-label" htmlFor="monthlySpend">{copy.labels.monthlySpend}</label>
            <select
              id="monthlySpend"
              value={values.monthlySpend}
              onChange={(e) =>
                setValues((p) => ({ ...p, monthlySpend: e.target.value as MonthlySpend }))
              }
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
            <label className="field-label" htmlFor="platform">{copy.labels.platform}</label>
            <select
              id="platform"
              value={values.platform}
              onChange={(e) =>
                setValues((p) => ({ ...p, platform: e.target.value as Platform }))
              }
              className="field-control"
            >
              {shopifyOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {platformLabels[locale][opt]}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="section-block">
          <label className="field-label" htmlFor="notes">{copy.labels.notes}</label>
          <textarea
            id="notes"
            name="notes"
            placeholder={copy.placeholders.notes}
            value={values.notes}
            onChange={(e) => setValues((p) => ({ ...p, notes: e.target.value }))}
            className="field-control textarea-control"
          />
        </div>

        {status === "error" && submitMessage ? (
          <div className="field-error">{submitMessage}</div>
        ) : null}

        <div className="legal">{copy.legal}</div>

        <div className="cta-row">
          <button
            type="submit"
            disabled={status === "submitting"}
            className="cta-btn"
          >
            {status === "submitting" ? copy.submitBusy : copy.submitIdle}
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

