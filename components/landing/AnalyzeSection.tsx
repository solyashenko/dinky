import { Container } from "./Container";
import { Section } from "./Section";
import { Card } from "@/components/ui/card";

const categories = [
  { title: "Paid advertising performance", body: "Google Ads, Meta Ads, TikTok Ads" },
  { title: "Shopify & e-commerce signals", body: "What your store actually receives" },
  { title: "Analytics and measurement", body: "GA4 and event tracking verification" },
  { title: "Attribution integrity", body: "Tracking gaps and attribution windows" },
  { title: "Creative performance patterns", body: "Messaging & performance consistency" },
  { title: "Website conversion friction", body: "Drop-off behavior and leaks" },
  { title: "Channel efficiency", body: "Underused traffic sources and opportunities" },
];

export function AnalyzeSection() {
  return (
    <Section id="analyze" className="border-t border-neutral-800/60">
      <Container>
        <div className="max-w-3xl">
          <div className="text-2xl font-semibold tracking-tight text-neutral-100 md:text-3xl">
            We analyze the full performance system
          </div>
          <p className="mt-4 text-sm leading-7 text-neutral-300 md:text-base">
            Dinky looks across the entire chain&mdash;from ad delivery to attribution to on-site conversion&mdash;so recommendations fix performance, not just numbers.
          </p>
        </div>

        <div className="mt-10 grid gap-3 md:grid-cols-2">
          {categories.map((cat) => (
            <Card key={cat.title} className="border-neutral-800">
              <div className="p-5">
                <div className="text-sm font-semibold text-neutral-100">{cat.title}</div>
                <div className="mt-1 text-sm text-neutral-300">{cat.body}</div>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  );
}

