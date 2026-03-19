import { Container } from "./Container";
import { Section } from "./Section";
import { Card } from "@/components/ui/card";

const steps = [
  {
    title: "Submit up to 3 traffic sources",
    body: "Tell us which channels you want diagnosed.",
  },
  {
    title: "Share the necessary data",
    body: "Connect accounts or provide exports so we can verify performance and measurement.",
  },
  {
    title: "Receive your audit and roadmap",
    body: "Get a clear diagnosis, priorities, and concrete next steps.",
  },
  {
    title: "Fix what matters first",
    body: "Act on the roadmap yourself&mdash;or ask for implementation support if you want it.",
  },
];

export function HowItWorksSection() {
  return (
    <Section id="how-it-works" className="border-t border-neutral-800/60">
      <Container>
        <div className="max-w-3xl">
          <div className="text-2xl font-semibold tracking-tight text-neutral-100 md:text-3xl">
            How the free audit works
          </div>
          <p className="mt-4 text-sm leading-7 text-neutral-300 md:text-base">
            Simple. Low-friction. Decision-ready.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-4">
          {steps.map((s, idx) => (
            <div key={s.title} className="relative">
              <Card className="h-full border-neutral-800">
                <div className="p-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-neutral-800 bg-neutral-950/60 text-sm font-semibold text-emerald-400">
                      {idx + 1}
                    </div>
                    <div className="text-sm font-semibold text-neutral-100">{s.title}</div>
                  </div>
                  <div className="mt-3 text-sm leading-6 text-neutral-300">{s.body}</div>
                </div>
              </Card>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

