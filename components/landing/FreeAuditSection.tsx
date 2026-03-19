"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Container } from "./Container";
import { Section } from "./Section";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AuditRequestForm } from "./LeadForm/AuditRequestForm";
import { ArrowRight } from "lucide-react";

const bullets = [
  "Up to 3 traffic sources diagnosed",
  "Actionable recommendations tied to what you actually need to fix",
  "A prioritized roadmap with clear next steps",
  "No-obligation audit&mdash;you keep full control",
];

export function FreeAuditSection() {
  const reduceMotion = useReducedMotion();

  return (
    <Section id="free-audit" className="border-t border-neutral-800/60">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1fr_560px] lg:gap-12">
          <div className="max-w-2xl">
            <div className="text-2xl font-semibold tracking-tight text-neutral-100 md:text-3xl">
              Get a free audit of up to 3 traffic sources
            </div>
            <p className="mt-4 text-sm leading-7 text-neutral-300">
              No long intro calls. No contracts. Submit your channels and see how Dinky diagnoses
              performance&mdash;then decide what to do next.
            </p>

            <div className="mt-6 grid gap-3">
              {bullets.map((b) => (
                <Card key={b} className="border-neutral-800">
                  <div className="p-5 text-sm leading-6 text-neutral-100">{b}</div>
                </Card>
              ))}
            </div>

            <div className="mt-7">
              <a href="#free-audit-form" className="inline-flex">
                <Button variant="secondary" size="lg">
                  Request the free audit
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </a>
            </div>
          </div>

          <motion.div
            id="free-audit-form"
            initial={reduceMotion ? undefined : { opacity: 0, y: 12 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="w-full"
          >
            <div className="mb-3 text-xs font-semibold tracking-widest text-neutral-400">
              What happens next
            </div>
            <AuditRequestForm />
          </motion.div>
        </div>
      </Container>
    </Section>
  );
}

