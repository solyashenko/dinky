import { ArrowRightCircle, Cpu, LineChart, Radar, Shapes, Smartphone } from "lucide-react";
import { Container } from "./Container";
import { Section } from "./Section";
import { Card } from "@/components/ui/card";

const bullets = [
  {
    icon: Cpu,
    title: "Misleading performance signals",
    body: "Platforms can overreport performance when tracking, attribution windows, or pixel events don&rsquo;t match reality.",
  },
  {
    icon: LineChart,
    title: "False confidence from dashboards",
    body: "Dashboards summarize numbers without explaining why results change&mdash;so issues stay hidden.",
  },
  {
    icon: Radar,
    title: "Attribution that breaks decisions",
    body: "Attribution can be misleading or broken, so you scale the wrong audiences, offers, or channels.",
  },
  {
    icon: Shapes,
    title: "Creative performance gets misunderstood",
    body: "What looks good in clicks isn&rsquo;t always what drives revenue and profitability.",
  },
  {
    icon: Smartphone,
    title: "Conversion leaks go undiagnosed",
    body: "Website drop-off and conversion friction stay invisible until it gets expensive.",
  },
  {
    icon: ArrowRightCircle,
    title: "Missed growth across channels",
    body: "The pieces aren&rsquo;t connected, so underused traffic sources and ad inventory opportunities remain untapped.",
  },
];

export function ProblemSection() {
  return (
    <Section id="problem" className="border-t border-neutral-800/60">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-12">
          <div>
            <div className="text-2xl font-semibold tracking-tight text-neutral-100 md:text-3xl">
              Your data might look fine&mdash;while your budget quietly leaks.
            </div>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-neutral-300 md:text-base">
              We&rsquo;re spending money, but we&rsquo;re not fully sure what&rsquo;s really working.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {bullets.map((b) => {
              const Icon = b.icon;
              return (
                <Card key={b.title} className="border-neutral-800">
                  <div className="flex items-start gap-3 p-4">
                    <Icon className="mt-0.5 h-5 w-5 text-emerald-400" />
                    <div>
                      <div className="text-sm font-semibold text-neutral-100">{b.title}</div>
                      <div className="mt-1 text-sm leading-6 text-neutral-300">{b.body}</div>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </Container>
    </Section>
  );
}

