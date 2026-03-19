import { Container } from "./Container";
import { Section } from "./Section";
import { Card } from "@/components/ui/card";
import { BarChart3, ShieldCheck } from "lucide-react";

const founders = [
  {
    name: "Sergey Liashenko",
    role: "AdTech & performance infrastructure background",
    body: "Sergey brings deep, hands-on experience from building advertising systems and performance marketing infrastructure. At Dinky, that experience becomes practical audits: we focus on what causes performance outcomes, not vanity metrics.",
    icon: BarChart3,
  },
  {
    name: "Alexey Soldov",
    role: "Measurement, attribution, and ad platform expertise",
    body: "Alexey has worked across performance marketing, analytics, and marketing systems that power real acquisition. Dinky applies that expertise to help advertisers verify what&rsquo;s working and why&mdash;so decisions are grounded in truth.",
    icon: ShieldCheck,
  },
];

export function FoundersSection() {
  return (
    <Section id="founders" className="border-t border-neutral-800/60">
      <Container>
        <div className="max-w-3xl">
          <div className="text-2xl font-semibold tracking-tight text-neutral-100 md:text-3xl">
            Operator-led, built for performance reality
          </div>
          <p className="mt-4 text-sm leading-7 text-neutral-300 md:text-base">
            Together, Sergey and Alexey have worked in the advertising industry for more than 12 years, including building multiple AdTech platforms and working with major clients globally.
          </p>
        </div>

        <div className="mt-10 grid gap-3 lg:grid-cols-2">
          {founders.map((f) => {
            const Icon = f.icon;
            return (
              <Card key={f.name} className="border-neutral-800">
                <div className="p-7">
                  <div className="flex items-start gap-3">
                    <div className="mt-1 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-800 bg-neutral-950/40">
                      <Icon className="h-5 w-5 text-emerald-400" />
                    </div>
                    <div>
                      <div className="text-base font-semibold text-neutral-100">{f.name}</div>
                      <div className="mt-1 text-sm text-neutral-300">{f.role}</div>
                    </div>
                  </div>
                  <div className="mt-4 text-sm leading-7 text-neutral-300">{f.body}</div>
                </div>
              </Card>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}

