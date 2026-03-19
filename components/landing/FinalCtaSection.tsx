import { Container } from "./Container";
import { Section } from "./Section";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function FinalCtaSection() {
  return (
    <Section id="final-cta" className="border-t border-neutral-800/60">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <div className="text-2xl font-semibold tracking-tight text-neutral-100 md:text-3xl">
            Stop guessing. Get your free diagnosis.
          </div>
          <p className="mt-4 text-sm leading-7 text-neutral-300 md:text-base">
            Request your free audit of up to 3 traffic sources and receive a prioritized roadmap to fix what&rsquo;s wrong in your marketing performance.
          </p>

          <div className="mt-8">
            <a href="#free-audit-form">
              <Button size="lg" className="w-full sm:w-auto">
                Request the free audit
                <ArrowRight className="h-4 w-4" />
              </Button>
            </a>
          </div>

          <div className="mt-4 text-xs text-neutral-400">
            No contract. No obligation. Clear next steps.
          </div>
        </div>
      </Container>
    </Section>
  );
}

