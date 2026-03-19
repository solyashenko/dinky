import { Container } from "./Container";
import { Section } from "./Section";
import { Card } from "@/components/ui/card";

const deliverables = [
  {
    title: "A clear diagnosis",
    body: "The biggest reasons your marketing isn&rsquo;t performing as expected.",
  },
  {
    title: "Prioritized fixes",
    body: "A list ranked by expected impact, so you know what to fix first.",
  },
  {
    title: "Actionable recommendations",
    body: "Concrete next steps you can assign to your team or partners.",
  },
  {
    title: "A practical roadmap",
    body: "Connected guidance across ads, tracking/attribution, and conversion.",
  },
  {
    title: "Optional implementation support",
    body: "If you want Dinky to help execute the plan.",
  },
];

export function WhatYouGetSection() {
  return (
    <Section id="what-you-get" className="border-t border-neutral-800/60">
      <Container>
        <div className="max-w-3xl">
          <div className="text-2xl font-semibold tracking-tight text-neutral-100 md:text-3xl">
            What you get: clarity you can act on
          </div>
          <p className="mt-4 text-sm leading-7 text-neutral-300 md:text-base">
            The goal isn&rsquo;t more analytics. The goal is better decisions and less wasted spend.
          </p>
        </div>

        <div className="mt-10 grid gap-3 md:grid-cols-3">
          {deliverables.map((d) => (
            <Card key={d.title} className="border-neutral-800">
              <div className="p-6">
                <div className="text-sm font-semibold text-neutral-100">{d.title}</div>
                <div className="mt-2 text-sm leading-6 text-neutral-300">{d.body}</div>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  );
}

