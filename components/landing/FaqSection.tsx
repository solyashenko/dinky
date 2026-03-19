"use client";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Container } from "./Container";
import { Section } from "./Section";

const faqs = [
  {
    q: "What do you need from me to start?",
    a: "We&rsquo;ll ask for the information required to review your performance and measurement for up to 3 traffic sources. You can typically connect accounts or provide exports so we can verify what&rsquo;s happening.",
  },
  {
    q: "Which traffic sources can I include?",
    a: "Your free audit covers up to 3 traffic sources. During submission, you choose the channels you want diagnosed, and we guide the next details.",
  },
  {
    q: "Do you need perfect tracking to deliver value?",
    a: "No. Part of the audit is finding where measurement and attribution break down. Even if your tracking isn&rsquo;t ideal, Dinky helps you understand what to fix first to improve outcomes.",
  },
  {
    q: "Is Dinky just automated analysis?",
    a: "Dinky uses AI-powered performance intelligence, but the output is designed to be decision-ready: diagnosis, priorities, and recommendations you can act on.",
  },
  {
    q: "How is this different from a dashboard or reporting tool?",
    a: "Dashboards aggregate numbers. Dinky diagnoses performance problems and explains the root causes, then turns them into prioritized, actionable next steps.",
  },
  {
    q: "Can you help implement the recommendations?",
    a: "Yes, Dinky can optionally support implementation depending on your needs. The audit itself is delivered without obligations.",
  },
  {
    q: "Is there a contract or long-term commitment?",
    a: "No. The free audit is no-obligation. You decide what to do next.",
  },
  {
    q: "How do you handle sensitive data?",
    a: "You&rsquo;ll share only what&rsquo;s needed for the audit. Dinky is designed to treat your marketing and e-commerce data with care.",
  },
];

export function FaqSection() {
  return (
    <Section id="faq" className="border-t border-neutral-800/60">
      <Container>
        <div className="max-w-3xl">
          <div className="text-2xl font-semibold tracking-tight text-neutral-100 md:text-3xl">
            FAQ
          </div>
          <p className="mt-3 text-sm leading-7 text-neutral-300 md:text-base">
            Direct answers to common objections.
          </p>
        </div>

        <div className="mt-8 rounded-xl border border-neutral-800 bg-neutral-900">
          <Accordion type="single" collapsible defaultValue="item-0">
            {faqs.map((item, idx) => (
              <AccordionItem key={item.q} value={`item-${idx}`} className="px-0">
                <AccordionTrigger className="px-5 text-neutral-100">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="px-5">{item.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </Container>
    </Section>
  );
}

