import { Container } from "./Container";
import { Section } from "./Section";
import { Card } from "@/components/ui/card";
import { Brain, ClipboardCheck, Map } from "lucide-react";

const cards = [
  {
    icon: Brain,
    title: "Diagnosis",
    body: "Find the root causes behind wasted spend and misleading ROAS&mdash;what&rsquo;s wrong, not just what happened.",
  },
  {
    icon: ClipboardCheck,
    title: "Priorities",
    body: "Rank fixes by expected impact, so your team knows what to do first and what to stop doing.",
  },
  {
    icon: Map,
    title: "Roadmap",
    body: "A practical sequence connecting ads, tracking/attribution, and conversion&mdash;so recommendations translate into outcomes.",
  },
];

export function SolutionSection() {
  return (
    <Section id="solution">
      <Container>
        <div className="max-w-3xl">
          <div className="text-2xl font-semibold tracking-tight text-neutral-100 md:text-3xl">
            Dinky audits your marketing like a performance operator.
          </div>
          <p className="mt-4 text-sm leading-7 text-neutral-300 md:text-base">
            Dinky turns messy marketing and e-commerce data into a clear diagnosis, ranked priorities, and actionable next steps&mdash;so you can improve performance without building analytics yourself.
          </p>
        </div>

        <div className="mt-10 grid gap-3 md:grid-cols-3">
          {cards.map((c) => {
            const Icon = c.icon;
            return (
              <Card key={c.title} className="border-neutral-800">
                <div className="p-6">
                  <div className="flex items-center gap-3">
                    <Icon className="h-5 w-5 text-emerald-400" />
                    <div className="text-sm font-semibold text-neutral-100">{c.title}</div>
                  </div>
                  <div className="mt-3 text-sm leading-7 text-neutral-300">{c.body}</div>
                </div>
              </Card>
            );
          })}
        </div>

        <div className="mt-8 text-sm text-neutral-300">Built for teams who need clarity fast.</div>
      </Container>
    </Section>
  );
}

