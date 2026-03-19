import { Container } from "./Container";
import { Section } from "./Section";
import { Card } from "@/components/ui/card";
import { Check } from "lucide-react";

const bullets = [
  "E-commerce and DTC brands running paid acquisition",
  "Teams already spending on Google Ads, Meta Ads, or TikTok Ads",
  "Founders, CMOs, growth leads, and performance marketing teams who need clarity fast",
  "Businesses spending roughly €10k–€100k+ per month on advertising",
];

const fitCheck = [
  "You want fewer assumptions and more truth",
  "You need prioritized fixes",
  "You want business-ready recommendations",
];

export function WhoThisIsForSection() {
  return (
    <Section id="who-this-is-for" className="border-t border-neutral-800/60">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1fr_420px] lg:gap-12">
          <div>
            <div className="text-2xl font-semibold tracking-tight text-neutral-100 md:text-3xl">
              Who this is for
            </div>
            <div className="mt-6 grid gap-3">
              {bullets.map((b) => (
                <Card key={b} className="border-neutral-800">
                  <div className="p-5 text-sm leading-6 text-neutral-100">{b}</div>
                </Card>
              ))}
            </div>
          </div>

          <div>
            <Card className="border-neutral-800">
              <div className="p-6">
                <div className="text-sm font-semibold text-neutral-100">Fit check</div>
                <div className="mt-4 space-y-3">
                  {fitCheck.map((line) => (
                    <div key={line} className="flex items-start gap-3">
                      <Check className="mt-0.5 h-4 w-4 flex-none text-emerald-400" />
                      <div className="text-sm leading-6 text-neutral-300">{line}</div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 text-sm text-neutral-300">
                  If you suspect wasted budget, misleading ROAS, broken attribution, or conversion leaks&mdash;Dinky is built for you.
                </div>
              </div>
            </Card>
          </div>
        </div>
      </Container>
    </Section>
  );
}

