"use client";

import * as React from "react";
import { AuditRequestForm } from "@/components/landing/LeadForm/AuditRequestForm";
import Image from "next/image";

type Locale = "en" | "fr";

const siteCopy = {
  en: {
    brandSubtitle: "Data • Insights • Navigation • Knowledge • Yield",
    nav: {
      problem: "Problem",
      deliverables: "Deliverables",
      founders: "Founders",
      cta: "Get Free Audit",
      languageLabel: "Switch language",
      homeAria: "Dinky home",
    },
    hero: {
      eyebrow: "Performance intelligence for e-commerce teams",
      title: "Turn scattered ad data into clear, profitable decisions.",
      description:
        "Dinky helps brands move from multi-channel chaos to one transparent, optimized system. We audit media, measurement, creative, and site performance so you know exactly what is driving growth and what is quietly wasting budget.",
      primaryCta: "Get Free Audit",
      secondaryCta: "See Deliverables",
      chips: [
        "Google Ads",
        "Meta Ads",
        "TikTok Ads",
        "GA4 / Shopify",
        "Attribution clarity",
      ],
      mascotAlt: "Dinky brand illustration",
      metrics: {
        reportedLabel: "Reported platform ROAS",
        reportedValue: "4.2x",
        reportedSub: "the story most dashboards tell",
        actualLabel: "Actual profit direction",
        actualValue: "-8%",
        actualSub: "what Dinky helps explain",
      },
      philosophy: {
        kicker: "Brand philosophy",
        title: "From chaos to structure, from reports to real navigation.",
        description:
          "Dinky is built around a simple idea: data should not just be collected. It should help teams see clearly, act confidently, and grow with less waste.",
        items: [
          {
            title: "Data",
            text: "Clean inputs across channels, analytics, and store behavior.",
          },
          {
            title: "Navigation",
            text: "Clear direction on what to fix first and what to ignore.",
          },
          {
            title: "Yield",
            text: "More profitable decisions, not just more reporting noise.",
          },
        ],
      },
    },
    summaryCards: [
      {
        kicker: "The pain",
        title: "You are buying traffic, but not always buying clarity",
        text: "Most teams have reports. Very few have a reliable diagnosis of what is actually creating profit and what is quietly wasting money.",
      },
      {
        kicker: "The difference",
        title: "Dinky interprets the system, not just the numbers",
        text: "Dinky does the analytical work for you. We do not just aggregate data; we interpret it and translate it into decisions.",
      },
      {
        kicker: "The result",
        title: "A calmer, more accountable path to profitable growth",
        text: "You get priorities, recommendations, and a practical path forward you can execute internally or with our support.",
      },
    ],
    problem: {
      kicker: "Why this matters",
      title: "Most analytics stacks are useful for reporting, but weak at guiding decisions",
      text: "That is why brands keep scaling into inefficiency. The numbers feel good enough to continue, but the underlying system is still leaking value.",
      bullets: [
        "ROAS looks positive, but contribution margin is weak",
        "Platforms and analytics tell different stories",
        "Budget is allocated to the wrong campaigns or channels",
        "Creative fatigue goes unnoticed for too long",
        "Website friction kills performance after the click",
        "Teams miss growth opportunities because no one is connecting the system end-to-end",
      ],
    },
    deliverables: {
      kicker: "Deliverables",
      title: "What you receive from Dinky",
      items: [
        "Wasted budget analysis across channels and campaigns",
        "Tracking and attribution review",
        "Creative performance analysis",
        "Website conversion friction insights",
        "Missed inventory and channel opportunities",
        "Prioritized action plan with clear next steps",
      ],
    },
    howItWorks: {
      kicker: "How it works",
      title: "Simple, founder-led, and built around useful output",
      steps: [
        {
          title: "Submit your audit request",
          text: "Share your store, channels, and current spend range.",
        },
        {
          title: "We review up to 3 traffic sources",
          text: "Ads, attribution, creative signals, and website behavior.",
        },
        {
          title: "You get a first diagnosis",
          text: "What is misleading, what is leaking value, and what to fix first.",
        },
        {
          title: "Choose your next step",
          text: "Use the recommendations internally or continue with a deeper audit.",
        },
      ],
    },
    audit: {
      kicker: "Free audit",
      title: "See what is actually broken before you scale harder",
      text: "We review up to 3 traffic sources and show you what is misleading, what is wasted, and what to fix first. No long intro calls. No obligation. Just a useful, founder-led starting point.",
      list: [
        "Up to 3 traffic sources reviewed",
        "Founder-led diagnostic perspective",
        "Actionable recommendations",
        "Clear next steps with no obligation",
      ],
      primaryCta: "Request Free Audit",
      secondaryCta: "Meet the Founders",
    },
    founders: {
      kicker: "Founder-led",
      title: "Built by operators who know what profitable performance really looks like",
      text: "Sergey Liashenko and Alexey Soldov have spent more than 12 years building businesses in advertising and AdTech. They have worked on social media advertising platforms, DSP-related products, and performance systems designed for serious clients and real budgets.",
      cards: [
        {
          name: "Sergey Liashenko",
          image: "/founders/sergey-liashenko.png",
          text: "Co-founder focused on advertising operations, commercial strategy, and performance execution in real business environments.",
        },
        {
          name: "Alexey Soldov",
          image: "/founders/alexey-soldov.png",
          text: "Co-founder focused on analytics systems, marketing infrastructure, and building scalable AdTech products.",
        },
      ],
      philosophyTitle: "Why Dinky exists",
      philosophyText:
        "Because most companies do not need more dashboards. They need an intelligent operating view that turns fragmented signals into clear action.",
      philosophyBullets: [
        "Less noise, more navigation",
        "Less guessing, more accountability",
        "Less reporting theater, more profitable decisions",
      ],
    },
    footer: {
      aboutTitle: "Dinky",
      aboutText:
        "We help e-commerce teams turn scattered ad data into a clear diagnosis, priority actions, and measurable growth decisions.",
      officeTitle: "Office",
      contactTitle: "Contact",
      created: "Created in 2026",
      bottom: "Performance analytics, attribution clarity, profitable growth.",
      logoAlt: "Dinky mark",
    },
  },
  fr: {
    brandSubtitle: "Data • Insights • Navigation • Knowledge • Yield",
    nav: {
      problem: "Probleme",
      deliverables: "Livrables",
      founders: "Fondateurs",
      cta: "Audit gratuit",
      languageLabel: "Changer de langue",
      homeAria: "Accueil Dinky",
    },
    hero: {
      eyebrow: "Intelligence de performance pour les equipes e-commerce",
      title: "Transformez des donnees publicitaires dispersees en decisions claires et rentables.",
      description:
        "Dinky aide les marques a passer d'un chaos multi-canal a un systeme transparent et optimise. Nous auditons les medias, la mesure, la creation et la performance du site pour vous montrer precisement ce qui fait grandir la marque et ce qui gaspille discrètement le budget.",
      primaryCta: "Audit gratuit",
      secondaryCta: "Voir les livrables",
      chips: [
        "Google Ads",
        "Meta Ads",
        "TikTok Ads",
        "GA4 / Shopify",
        "Clarite d'attribution",
      ],
      mascotAlt: "Illustration de marque Dinky",
      metrics: {
        reportedLabel: "ROAS affiche par les plateformes",
        reportedValue: "4.2x",
        reportedSub: "l'histoire que racontent la plupart des dashboards",
        actualLabel: "Direction reelle du profit",
        actualValue: "-8%",
        actualSub: "ce que Dinky aide a expliquer",
      },
      philosophy: {
        kicker: "Philosophie de marque",
        title: "Du chaos a la structure, des rapports a une vraie navigation.",
        description:
          "Dinky repose sur une idee simple : les donnees ne doivent pas seulement etre collectées. Elles doivent aider les equipes a voir clair, agir avec confiance et croitre avec moins de gaspillage.",
        items: [
          {
            title: "Data",
            text: "Des entrees propres a travers les canaux, l'analytics et le comportement du site.",
          },
          {
            title: "Navigation",
            text: "Une direction claire sur ce qu'il faut corriger d'abord et ce qu'il faut ignorer.",
          },
          {
            title: "Yield",
            text: "Des decisions plus rentables, pas seulement plus de bruit dans les reportings.",
          },
        ],
      },
    },
    summaryCards: [
      {
        kicker: "La douleur",
        title: "Vous achetez du trafic, mais pas toujours de la clarte",
        text: "La plupart des equipes ont des rapports. Tres peu ont un diagnostic fiable de ce qui cree vraiment du profit et de ce qui gaspille silencieusement de l'argent.",
      },
      {
        kicker: "La difference",
        title: "Dinky interprete le systeme, pas seulement les chiffres",
        text: "Dinky fait le travail analytique pour vous. Nous n'aggregons pas seulement les donnees ; nous les interpretons et les transformons en decisions.",
      },
      {
        kicker: "Le resultat",
        title: "Un chemin plus calme et plus responsable vers une croissance rentable",
        text: "Vous obtenez des priorites, des recommandations et une feuille de route concrete a executer en interne ou avec notre accompagnement.",
      },
    ],
    problem: {
      kicker: "Pourquoi c'est important",
      title: "La plupart des stacks analytics sont utiles pour reporter, mais faibles pour guider les decisions",
      text: "C'est pour cela que les marques continuent de scaler dans l'inefficacite. Les chiffres semblent suffisamment bons pour continuer, mais le systeme sous-jacent fuit toujours de la valeur.",
      bullets: [
        "Le ROAS semble positif, mais la marge de contribution reste faible",
        "Les plateformes et l'analytics racontent des histoires differentes",
        "Le budget est alloue aux mauvaises campagnes ou aux mauvais canaux",
        "La fatigue creative passe inaperçue trop longtemps",
        "Les frictions du site cassent la performance apres le clic",
        "Les equipes ratent des opportunites de croissance parce que personne ne relie le systeme de bout en bout",
      ],
    },
    deliverables: {
      kicker: "Livrables",
      title: "Ce que vous recevez de Dinky",
      items: [
        "Analyse du budget gaspille par canal et par campagne",
        "Revue du tracking et de l'attribution",
        "Analyse de la performance creative",
        "Insights sur les frictions de conversion du site",
        "Opportunites manquees sur l'inventaire et les canaux",
        "Plan d'action priorise avec des prochaines etapes claires",
      ],
    },
    howItWorks: {
      kicker: "Comment ca marche",
      title: "Simple, mene par les fondateurs, et construit autour d'un resultat utile",
      steps: [
        {
          title: "Envoyez votre demande d'audit",
          text: "Partagez votre boutique, vos canaux et votre niveau de depense actuel.",
        },
        {
          title: "Nous analysons jusqu'a 3 sources de trafic",
          text: "Ads, attribution, signaux creatifs et comportement sur le site.",
        },
        {
          title: "Vous recevez un premier diagnostic",
          text: "Ce qui est trompeur, ce qui perd de la valeur et ce qu'il faut corriger en premier.",
        },
        {
          title: "Choisissez la suite",
          text: "Utilisez les recommandations en interne ou poursuivez avec un audit plus approfondi.",
        },
      ],
    },
    audit: {
      kicker: "Audit gratuit",
      title: "Voyez ce qui est vraiment casse avant d'accelerer davantage",
      text: "Nous analysons jusqu'a 3 sources de trafic et vous montrons ce qui est trompeur, ce qui est gaspille et ce qu'il faut corriger en premier. Pas de longs appels d'introduction. Aucun engagement. Juste un point de depart utile, porte par les fondateurs.",
      list: [
        "Jusqu'a 3 sources de trafic analysees",
        "Diagnostic mene par les fondateurs",
        "Recommandations actionnables",
        "Prochaines etapes claires, sans engagement",
      ],
      primaryCta: "Demander l'audit gratuit",
      secondaryCta: "Rencontrer les fondateurs",
    },
    founders: {
      kicker: "Mene par les fondateurs",
      title: "Construit par des operateurs qui savent a quoi ressemble une performance vraiment rentable",
      text: "Sergey Liashenko et Alexey Soldov ont passe plus de 12 ans a construire des activites dans la publicite et l'AdTech. Ils ont travaille sur des plateformes publicitaires social media, des produits lies aux DSP et des systemes de performance concus pour des clients exigeants et des budgets reels.",
      cards: [
        {
          name: "Sergey Liashenko",
          image: "/founders/sergey-liashenko.png",
          text: "Co-fondateur concentre sur les operations publicitaires, la strategie commerciale et l'execution de la performance dans des environnements business reels.",
        },
        {
          name: "Alexey Soldov",
          image: "/founders/alexey-soldov.png",
          text: "Co-fondateur concentre sur les systemes analytics, l'infrastructure marketing et la construction de produits AdTech scalables.",
        },
      ],
      philosophyTitle: "Pourquoi Dinky existe",
      philosophyText:
        "Parce que la plupart des entreprises n'ont pas besoin de plus de dashboards. Elles ont besoin d'une vue operationnelle intelligente qui transforme des signaux fragmentes en actions claires.",
      philosophyBullets: [
        "Moins de bruit, plus de navigation",
        "Moins d'intuition, plus de responsabilite",
        "Moins de theatre du reporting, plus de decisions rentables",
      ],
    },
    footer: {
      aboutTitle: "Dinky",
      aboutText:
        "Nous aidons les equipes e-commerce a transformer des donnees publicitaires eparpillees en diagnostic clair, actions prioritaires et decisions de croissance mesurables.",
      officeTitle: "Bureau",
      contactTitle: "Contact",
      created: "Cree en 2026",
      bottom: "Analytics de performance, clarte d'attribution, croissance rentable.",
      logoAlt: "Logo Dinky",
    },
  },
} as const;

export default function Page() {
  const [locale, setLocale] = React.useState<Locale>("en");

  React.useEffect(() => {
    const storedLocale = window.localStorage.getItem("dinky-locale");
    if (storedLocale === "en" || storedLocale === "fr") {
      setLocale(storedLocale);
      return;
    }

    if (window.navigator.language.toLowerCase().startsWith("fr")) {
      setLocale("fr");
    }
  }, []);

  React.useEffect(() => {
    document.documentElement.lang = locale;
    window.localStorage.setItem("dinky-locale", locale);
  }, [locale]);

  const t = siteCopy[locale];

  return (
    <>
      <style>{`
        :root {
          --bg: #f6f6f8;
          --bg-soft: #ede8ff;
          --panel: #ffffff;
          --panel-alt: #f3eeff;
          --line: #d9d1ef;
          --line-strong: #bcb8cf;
          --text: #23232e;
          --muted: #5f6270;
          --accent: #30eea2;
          --accent-2: #aa8cff;
          --accent-3: #04a76d;
          --danger: #d86a87;
          --radius: 28px;
          --shadow: 0 24px 60px rgba(73, 53, 122, 0.12);
        }

        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body {
          color: var(--text);
          background:
            radial-gradient(560px 300px at 7% 7%, rgba(170,140,255,0.22), transparent 60%),
            radial-gradient(520px 280px at 96% 10%, rgba(48,238,162,0.15), transparent 62%),
            linear-gradient(180deg, #f8f7ff 0%, #f6f6f8 46%, #efeaff 100%);
        }

        a { color: inherit; }

        .page {
          min-height: 100vh;
          overflow-x: hidden;
          position: relative;
        }

        .page::before,
        .page::after {
          content: "";
          position: absolute;
          border-radius: 999px;
          pointer-events: none;
          z-index: 0;
          filter: blur(2px);
        }

        .page::before {
          width: 280px;
          height: 180px;
          right: -80px;
          top: 340px;
          background: rgba(170, 140, 255, 0.22);
        }

        .page::after {
          width: 240px;
          height: 160px;
          left: -80px;
          top: 860px;
          background: rgba(48, 238, 162, 0.16);
        }

        .container {
          width: 100%;
          max-width: 1240px;
          margin: 0 auto;
          padding: 0 24px;
          position: relative;
          z-index: 1;
        }

        .nav {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 18px;
          padding: 30px 0 20px;
        }

        .brand {
          display: flex;
          align-items: center;
          gap: 12px;
          text-decoration: none;
          min-width: 0;
        }

        .brand-mark-wrap {
          width: 58px;
          height: 58px;
          border-radius: 18px;
          border: 1.5px solid var(--line);
          background: linear-gradient(180deg, #f7f2ff, #fffefc);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 8px 20px rgba(73, 53, 122, 0.08);
          overflow: hidden;
          flex-shrink: 0;
        }

        .brand-logo {
          display: block;
          width: 40px;
          height: auto;
        }

        .brand-word {
          display: flex;
          flex-direction: column;
          gap: 4px;
          min-width: 0;
          overflow: visible;
        }

        .brand-title {
          display: inline-flex;
          align-items: flex-end;
          gap: 0.01em;
          font-size: 26px;
          font-weight: 760;
          line-height: 1.06;
          letter-spacing: -0.02em;
          color: var(--text);
          white-space: nowrap;
          padding-right: 0.08em;
        }

        .brand-letter {
          display: inline-block;
          min-width: 0.52em;
        }

        .brand-subtitle {
          color: var(--muted);
          font-size: 11px;
          letter-spacing: 0.07em;
          text-transform: uppercase;
          white-space: nowrap;
        }

        .nav-right {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 14px;
          flex-wrap: wrap;
        }

        .lang-switch {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          padding: 4px;
          border-radius: 999px;
          border: 1px solid var(--line);
          background: rgba(255, 255, 255, 0.88);
          box-shadow: 0 8px 20px rgba(73, 53, 122, 0.06);
        }

        .lang-btn {
          border: 0;
          background: transparent;
          color: var(--muted);
          border-radius: 999px;
          padding: 8px 12px;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.08em;
          cursor: pointer;
        }

        .lang-btn--active {
          color: var(--text);
          background: linear-gradient(180deg, #efeaff, #ffffff);
          box-shadow: inset 0 0 0 1px #d3caeb;
        }

        .nav-links {
          display: flex;
          align-items: center;
          gap: 16px;
          flex-wrap: wrap;
        }

        .nav-link {
          text-decoration: none;
          color: var(--muted);
          font-size: 15px;
          font-weight: 480;
        }

        .btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          text-decoration: none;
          border-radius: 18px;
          padding: 14px 18px;
          border: 1.5px solid transparent;
          font-size: 15px;
          font-weight: 650;
          transition: transform 0.15s ease, opacity 0.15s ease, border-color 0.15s ease;
          cursor: pointer;
        }

        .btn:hover { transform: translateY(-1px); }

        .btn-primary {
          color: var(--text);
          background: linear-gradient(140deg, #dffceb, #e9e4ff 60%, #f6f4ff);
          border-color: #c8bee6;
          box-shadow: 0 10px 22px rgba(140, 111, 205, 0.16);
        }

        .btn-secondary {
          color: var(--text);
          background: #ffffff;
          border-color: #cbc3e5;
        }

        .hero {
          display: grid;
          grid-template-columns: 1.04fr 0.96fr;
          gap: 28px;
          align-items: stretch;
          padding: 18px 0 42px;
        }

        .eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 10px 14px;
          border-radius: 999px;
          border: 1px solid var(--line);
          background: #ffffff;
          color: var(--muted);
          font-size: 13px;
          letter-spacing: 0.03em;
          margin-bottom: 22px;
        }

        .hero h1 {
          margin: 0;
          max-width: 780px;
          font-size: clamp(52px, 8vw, 92px);
          line-height: 0.94;
          letter-spacing: -0.065em;
          font-weight: 760;
          text-transform: uppercase;
        }

        .hero p {
          margin: 24px 0 0;
          max-width: 760px;
          font-size: 22px;
          line-height: 1.5;
          color: var(--muted);
          font-weight: 360;
        }

        .hero-actions {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
          margin-top: 30px;
        }

        .mini-proof {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
          margin-top: 24px;
        }

        .mini-chip {
          padding: 10px 13px;
          border-radius: 14px;
          border: 1px solid var(--line);
          background: #ffffff;
          color: #4f5462;
          font-size: 14px;
        }

        .hero-card,
        .section-box,
        .summary-card,
        .step,
        .founder-card,
        .audit-box {
          border-radius: var(--radius);
          border: 1.5px solid var(--line);
          background: var(--panel);
          box-shadow: var(--shadow);
        }

        .hero-card { padding: 22px; }

        .hero-visual-top {
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 24px;
          border: 1.5px solid var(--line);
          background: linear-gradient(180deg, #f7f3ff, #fdfdff);
          padding: 20px;
          margin-bottom: 14px;
          min-height: 280px;
        }

        .hero-mascot {
          width: min(100%, 440px);
          height: auto;
        }

        .hero-philosophy {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 10px;
          margin-top: 14px;
        }

        .philosophy-item {
          border-radius: 16px;
          border: 1px solid #d9d2ef;
          background: #fff;
          padding: 12px;
        }

        .philosophy-item strong {
          display: block;
          font-size: 13px;
          line-height: 1.2;
          color: var(--text);
          margin-bottom: 4px;
        }

        .philosophy-item span {
          display: block;
          color: var(--muted);
          font-size: 12px;
          line-height: 1.45;
        }

        .metrics {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
          margin-bottom: 14px;
        }

        .metric {
          border-radius: 20px;
          padding: 18px;
          border: 1.5px solid var(--line);
          background: var(--panel-alt);
        }

        .metric-label {
          font-size: 13px;
          color: var(--muted);
          margin-bottom: 8px;
        }

        .metric-value {
          font-size: 34px;
          line-height: 1;
          letter-spacing: -0.05em;
          font-weight: 760;
          margin-bottom: 5px;
        }

        .metric-sub {
          color: #636876;
          font-size: 13px;
        }

        .card {
          border-radius: 24px;
          padding: 22px;
          border: 1.5px solid var(--line);
          background: linear-gradient(180deg, #f8f6ff, #ffffff);
        }

        .kicker {
          color: var(--accent-3);
          font-size: 12px;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          margin-bottom: 12px;
          font-weight: 650;
        }

        .card h3 {
          margin: 0 0 12px;
          font-size: 30px;
          line-height: 1.12;
          letter-spacing: -0.04em;
        }

        .card p {
          margin: 0 0 14px;
          color: var(--muted);
          font-size: 16px;
          line-height: 1.7;
        }

        .summary-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
          padding: 8px 0 28px;
        }

        .summary-card { padding: 24px; }

        .summary-card h4 {
          margin: 0 0 10px;
          font-size: 24px;
          line-height: 1.15;
          letter-spacing: -0.03em;
        }

        .summary-card p {
          margin: 0;
          color: var(--muted);
          font-size: 16px;
          line-height: 1.7;
        }

        .section { padding: 14px 0; }

        .section-grid {
          display: grid;
          grid-template-columns: 1.02fr 0.98fr;
          gap: 22px;
        }

        .section-box { padding: 30px; }

        .section-box--gradient {
          background: linear-gradient(180deg, rgba(170,140,255,0.12), rgba(48,238,162,0.08) 70%, #ffffff);
        }

        .section-box h2 {
          margin: 0 0 16px;
          font-size: 42px;
          line-height: 1.05;
          letter-spacing: -0.045em;
        }

        .section-box p {
          margin: 0 0 18px;
          color: var(--muted);
          font-size: 18px;
          line-height: 1.75;
        }

        .bullets {
          margin: 0;
          padding-left: 20px;
          color: #464b5a;
          font-size: 17px;
          line-height: 1.9;
        }

        .deliverables { display: grid; gap: 11px; }

        .deliverable {
          padding: 14px 15px;
          border-radius: 16px;
          border: 1px solid #d5cee9;
          background: #ffffff;
          color: var(--text);
          font-size: 15px;
          line-height: 1.45;
        }

        .steps {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 14px;
        }

        .step {
          padding: 20px;
          background: linear-gradient(180deg, #fff, #f7f3ff);
        }

        .step-num {
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.09em;
          color: #7f62d1;
          margin-bottom: 10px;
        }

        .step h4 {
          margin: 0 0 10px;
          font-size: 20px;
          line-height: 1.2;
          letter-spacing: -0.02em;
        }

        .step p {
          margin: 0;
          color: var(--muted);
          font-size: 15px;
          line-height: 1.65;
        }

        .audit-box {
          padding: 32px;
          background: linear-gradient(180deg, #f5f1ff, #ffffff);
        }

        .audit-grid {
          display: grid;
          grid-template-columns: 1fr 440px;
          gap: 24px;
          align-items: start;
        }

        .audit-box h2 {
          margin: 0 0 16px;
          max-width: 760px;
          font-size: 44px;
          line-height: 1.04;
          letter-spacing: -0.05em;
        }

        .audit-box p {
          margin: 0 0 18px;
          max-width: 760px;
          color: var(--muted);
          font-size: 18px;
          line-height: 1.75;
        }

        .audit-list {
          display: grid;
          gap: 9px;
          color: #4b5160;
          font-size: 16px;
          line-height: 1.6;
          margin-bottom: 22px;
        }

        .form-card {
          border-radius: 24px;
          padding: 10px;
          border: 1.5px solid var(--line);
          background: #ffffff;
          box-shadow: 0 14px 34px rgba(95, 77, 145, 0.12);
        }

        .form-card :global(.border-neutral-800) { border-color: #d9d1ef !important; }
        .form-card :global(.bg-neutral-950\\/30),
        .form-card :global(.bg-neutral-950\\/60),
        .form-card :global(.bg-neutral-950) { background: #f6f2ff !important; }
        .form-card :global(.text-neutral-100) { color: var(--text) !important; }
        .form-card :global(.text-neutral-300),
        .form-card :global(.text-neutral-200),
        .form-card :global(.text-neutral-400) { color: var(--muted) !important; }

        .founders {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
        }

        .founder-card { padding: 22px; }

        .founder-photo-wrap {
          margin-bottom: 14px;
          border-radius: 16px;
          overflow: hidden;
          border: 1px solid #d7cfea;
          background: #f4f0ff;
          aspect-ratio: 1 / 1;
        }

        .founder-photo {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .founder-card h4 {
          margin: 0 0 10px;
          font-size: 20px;
          letter-spacing: -0.02em;
        }

        .founder-card p {
          margin: 0;
          color: var(--muted);
          font-size: 15px;
          line-height: 1.7;
        }

        .founder-card--philosophy {
          background: linear-gradient(180deg, #f8f4ff, #ffffff);
        }

        .founder-card--philosophy ul {
          margin: 12px 0 0;
          padding-left: 18px;
          color: #464b5a;
          font-size: 14px;
          line-height: 1.7;
        }

        .footer-space { height: 34px; }

        .site-footer {
          margin-top: 8px;
          border-top: 1.5px solid var(--line);
          background: rgba(255, 255, 255, 0.66);
          backdrop-filter: blur(4px);
        }

        .footer-grid {
          display: grid;
          grid-template-columns: 1.25fr 1fr 1fr;
          gap: 24px;
          padding: 26px 0 14px;
        }

        .footer-col h5 {
          margin: 0 0 8px;
          font-size: 13px;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: #5f6270;
        }

        .footer-col p,
        .footer-col a {
          margin: 0;
          color: #3f4453;
          font-size: 14px;
          line-height: 1.65;
          text-decoration: none;
        }

        .footer-col a:hover {
          text-decoration: underline;
        }

        .footer-logo {
          width: 44px;
          height: auto;
          margin-bottom: 10px;
          display: block;
        }

        .footer-brand-row {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 10px;
        }

        .footer-brand-name {
          font-size: 22px;
          font-weight: 760;
          letter-spacing: -0.04em;
          color: var(--text);
        }

        .footer-bottom {
          border-top: 1px solid #ddd5ef;
          padding: 12px 0 24px;
          color: #676c7d;
          font-size: 13px;
          display: flex;
          justify-content: space-between;
          gap: 14px;
          flex-wrap: wrap;
        }

        @media (max-width: 1100px) {
          .hero,
          .section-grid,
          .audit-grid { grid-template-columns: 1fr; }

          .summary-grid,
          .steps,
          .founders,
          .metrics,
          .footer-grid,
          .hero-philosophy { grid-template-columns: 1fr; }
        }

        @media (max-width: 760px) {
          .container { padding: 0 18px; }

          .nav {
            flex-direction: column;
            align-items: flex-start;
            gap: 14px;
          }

          .nav-right {
            width: 100%;
            flex-direction: column;
            align-items: flex-start;
          }

          .brand-subtitle {
            white-space: normal;
          }

          .hero h1 { font-size: 50px; }

          .hero p,
          .section-box p,
          .audit-box p { font-size: 17px; }

          .section-box h2,
          .audit-box h2 { font-size: 34px; }

          .hero-actions {
            flex-direction: column;
            align-items: stretch;
          }

          .btn { width: 100%; }
          .mini-proof { display: grid; }
        }
      `}</style>

      <main className="page">
        <div className="container">
          <header className="nav">
            <a className="brand" href="#top" aria-label={t.nav.homeAria}>
              <span className="brand-mark-wrap" aria-hidden="true">
                <Image
                  src="/brand/smile.svg"
                  alt=""
                  width={58}
                  height={58}
                  className="brand-logo"
                />
              </span>
              <span className="brand-word">
                <span className="brand-title" aria-label="Dinky">
                  {"Dinky".split("").map((letter, index) => (
                    <span key={`${letter}-${index}`} className="brand-letter">
                      {letter}
                    </span>
                  ))}
                </span>
                <span className="brand-subtitle">{t.brandSubtitle}</span>
              </span>
            </a>

            <div className="nav-right">
              <div className="lang-switch" role="group" aria-label={t.nav.languageLabel}>
                <button
                  type="button"
                  className={`lang-btn ${locale === "en" ? "lang-btn--active" : ""}`}
                  onClick={() => setLocale("en")}
                >
                  EN
                </button>
                <button
                  type="button"
                  className={`lang-btn ${locale === "fr" ? "lang-btn--active" : ""}`}
                  onClick={() => setLocale("fr")}
                >
                  FR
                </button>
              </div>

              <div className="nav-links">
                <a className="nav-link" href="#problem">
                  {t.nav.problem}
                </a>
                <a className="nav-link" href="#what-you-get">
                  {t.nav.deliverables}
                </a>
                <a className="nav-link" href="#founders">
                  {t.nav.founders}
                </a>
                <a className="btn btn-primary" href="#audit">
                  {t.nav.cta}
                </a>
              </div>
            </div>
          </header>

          <section className="hero">
            <div>
              <div className="eyebrow">{t.hero.eyebrow}</div>

              <h1>{t.hero.title}</h1>

              <p>{t.hero.description}</p>

              <div className="hero-actions">
                <a className="btn btn-primary" href="#audit">
                  {t.hero.primaryCta}
                </a>
                <a className="btn btn-secondary" href="#what-you-get">
                  {t.hero.secondaryCta}
                </a>
              </div>

              <div className="mini-proof">
                {t.hero.chips.map((chip) => (
                  <div key={chip} className="mini-chip">
                    {chip}
                  </div>
                ))}
              </div>
            </div>

            <div className="hero-card">
              <div className="hero-visual-top">
                <Image
                  src="/brand/indicates.svg"
                  alt={t.hero.mascotAlt}
                  width={860}
                  height={860}
                  className="hero-mascot"
                />
              </div>

              <div className="metrics">
                <div className="metric">
                  <div className="metric-label">{t.hero.metrics.reportedLabel}</div>
                  <div className="metric-value">{t.hero.metrics.reportedValue}</div>
                  <div className="metric-sub">{t.hero.metrics.reportedSub}</div>
                </div>

                <div className="metric">
                  <div className="metric-label">{t.hero.metrics.actualLabel}</div>
                  <div className="metric-value" style={{ color: "var(--danger)" }}>
                    {t.hero.metrics.actualValue}
                  </div>
                  <div className="metric-sub">{t.hero.metrics.actualSub}</div>
                </div>
              </div>

              <div className="card">
                <div className="kicker">{t.hero.philosophy.kicker}</div>
                <h3>{t.hero.philosophy.title}</h3>
                <p>{t.hero.philosophy.description}</p>

                <div className="hero-philosophy">
                  {t.hero.philosophy.items.map((item) => (
                    <div key={item.title} className="philosophy-item">
                      <strong>{item.title}</strong>
                      <span>{item.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="summary-grid">
            {t.summaryCards.map((card) => (
              <div key={card.title} className="summary-card">
                <div className="kicker">{card.kicker}</div>
                <h4>{card.title}</h4>
                <p>{card.text}</p>
              </div>
            ))}
          </section>
        </div>

        <section className="section" id="problem">
          <div className="container">
            <div className="section-grid">
              <div className="section-box">
                <div className="kicker">{t.problem.kicker}</div>
                <h2>{t.problem.title}</h2>
                <p>{t.problem.text}</p>

                <ul className="bullets">
                  {t.problem.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>

              <div className="section-box section-box--gradient" id="what-you-get">
                <div className="kicker">{t.deliverables.kicker}</div>
                <h2>{t.deliverables.title}</h2>

                <div className="deliverables">
                  {t.deliverables.items.map((item) => (
                    <div key={item} className="deliverable">
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="section-box">
              <div className="kicker">{t.howItWorks.kicker}</div>
              <h2>{t.howItWorks.title}</h2>

              <div className="steps">
                {t.howItWorks.steps.map((step, index) => (
                  <div key={step.title} className="step">
                    <div className="step-num">{String(index + 1).padStart(2, "0")}</div>
                    <h4>{step.title}</h4>
                    <p>{step.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="audit">
          <div className="container">
            <div className="audit-box">
              <div className="audit-grid">
                <div>
                  <div className="kicker">{t.audit.kicker}</div>
                  <h2>{t.audit.title}</h2>
                  <p>{t.audit.text}</p>

                  <div className="audit-list">
                    {t.audit.list.map((item) => (
                      <div key={item}>• {item}</div>
                    ))}
                  </div>

                  <div className="hero-actions">
                    <a className="btn btn-primary" href="#form">
                      {t.audit.primaryCta}
                    </a>
                    <a className="btn btn-secondary" href="#founders">
                      {t.audit.secondaryCta}
                    </a>
                  </div>
                </div>

                <div className="form-card" id="form">
                  <AuditRequestForm locale={locale} />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="founders">
          <div className="container">
            <div className="section-box">
              <div className="kicker">{t.founders.kicker}</div>
              <h2>{t.founders.title}</h2>
              <p>{t.founders.text}</p>

              <div className="founders">
                {t.founders.cards.map((founder) => (
                  <div key={founder.name} className="founder-card">
                    <div className="founder-photo-wrap">
                      <Image
                        src={founder.image}
                        alt={founder.name}
                        width={600}
                        height={600}
                        className="founder-photo"
                      />
                    </div>
                    <h4>{founder.name}</h4>
                    <p>{founder.text}</p>
                  </div>
                ))}

                <div className="founder-card founder-card--philosophy">
                  <h4>{t.founders.philosophyTitle}</h4>
                  <p>{t.founders.philosophyText}</p>
                  <ul>
                    {t.founders.philosophyBullets.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="footer-space" />
          </div>
        </section>

        <footer className="site-footer" id="contact">
          <div className="container">
            <div className="footer-grid">
              <div className="footer-col">
                <h5>{t.footer.aboutTitle}</h5>
                <div className="footer-brand-row">
                  <Image
                    src="/brand/smile.svg"
                    alt={t.footer.logoAlt}
                    width={60}
                    height={60}
                    className="footer-logo"
                  />
                  <span className="footer-brand-name">Dinky</span>
                </div>
                <p>{t.footer.aboutText}</p>
              </div>

              <div className="footer-col">
                <h5>{t.footer.officeTitle}</h5>
                <p>Clichy, France</p>
                <p>Rue de Paris, 69</p>
              </div>

              <div className="footer-col">
                <h5>{t.footer.contactTitle}</h5>
                <p>
                  <a href="mailto:hello@dinky.cc">hello@dinky.cc</a>
                </p>
              </div>
            </div>

            <div className="footer-bottom">
              <span>{t.footer.created}</span>
              <span>{t.footer.bottom}</span>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}