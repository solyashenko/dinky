import { BarChart3, Target, Workflow } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Container } from "./Container";
import { Section } from "./Section";

export function TrustSection() {
  return (
    <Section id="trust" className="border-t border-neutral-800/60">
      <Container>
        <div className="grid items-start gap-8 lg:grid-cols-[1fr_360px] lg:gap-10">
          <div>
            <h2 className="text-sm font-semibold tracking-tight text-neutral-100 md:text-base">
              Built by operators who&rsquo;ve engineered performance systems
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-neutral-300 md:text-base">
              Sergey Liashenko and Alexey Soldov have worked together in business for more than 12 years in the advertising industry.
              Together they built multiple AdTech platforms, including social media advertising platforms and DSP-related technology.
              At Dinky, that operator experience becomes practical audits: we connect what ads signal to what your business actually achieves.
            </p>
          </div>

          <div className="grid gap-3">
            <Card className="border-neutral-800">
              <div className="flex items-center gap-3 p-4">
                <Target className="h-5 w-5 text-emerald-400" />
                <div>
                  <div className="text-sm font-semibold text-neutral-100">Ads</div>
                  <div className="text-sm text-neutral-300">Delivery &amp; performance patterns</div>
                </div>
              </div>
            </Card>
            <Card className="border-neutral-800">
              <div className="flex items-center gap-3 p-4">
                <BarChart3 className="h-5 w-5 text-emerald-400" />
                <div>
                  <div className="text-sm font-semibold text-neutral-100">Attribution</div>
                  <div className="text-sm text-neutral-300">Tracking integrity &amp; windows</div>
                </div>
              </div>
            </Card>
            <Card className="border-neutral-800">
              <div className="flex items-center gap-3 p-4">
                <Workflow className="h-5 w-5 text-emerald-400" />
                <div>
                  <div className="text-sm font-semibold text-neutral-100">Conversion</div>
                  <div className="text-sm text-neutral-300">Friction &amp; drop-off behavior</div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </Container>
    </Section>
  );
}

