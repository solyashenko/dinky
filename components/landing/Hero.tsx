"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="top" className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 top-[-110px] h-[360px] w-[360px] rounded-full bg-emerald-500/10 blur-2xl" />
      </div>

      <div className="relative">
        <div className="mx-auto max-w-6xl px-4 pb-12 pt-14 sm:px-6 lg:px-8 lg:pb-16 lg:pt-20">
          <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-12">
            <div>
              <div className="text-xs font-semibold tracking-widest text-neutral-400">
                Founder-led performance intelligence for advertisers
              </div>

              <h1 className="mt-4 text-4xl font-semibold tracking-tight text-neutral-100 sm:text-5xl">
                Find what&rsquo;s breaking your ROAS&mdash;and fix it.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-7 text-neutral-300 sm:text-lg">
                Dinky audits your paid acquisition, attribution, and conversion performance. You get a clear diagnosis,
                prioritized recommendations, and an implementation-ready roadmap&mdash;so you don&rsquo;t have to figure out
                analytics yourself.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a href="#free-audit-form" className="inline-flex">
                  <Button size="lg">
                    Request your free audit
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </a>
                <a href="#what-you-get" className="inline-flex">
                  <Button variant="secondary" size="lg">
                    See what you&rsquo;ll receive
                  </Button>
                </a>
              </div>

              <div className="mt-5 flex flex-col gap-2 text-sm text-neutral-300 sm:flex-row sm:items-center sm:gap-3">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                <span>
                  Free audit of up to 3 traffic sources. No contract&mdash;just submit and get clarity.
                </span>
              </div>
            </div>

            <motion.div
              initial={reduceMotion ? undefined : { opacity: 0, y: 10 }}
              animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className={cn("mt-2")}
            >
              <Card className="relative border-neutral-800">
                <div className="p-6 sm:p-7">
                  <div className="text-xs font-semibold tracking-widest text-neutral-400">
                    What you get in the free audit
                  </div>
                  <h2 className="mt-3 text-xl font-semibold tracking-tight text-neutral-100">
                    Diagnosis → Priorities → Roadmap
                  </h2>

                  <div className="mt-5 grid gap-3">
                    <div className="rounded-lg border border-neutral-800 bg-neutral-900 p-4">
                      <div className="text-sm font-semibold text-neutral-100">Diagnosis</div>
                      <div className="mt-1 text-sm text-neutral-300">
                        What&rsquo;s wrong in your marketing performance and measurement.
                      </div>
                    </div>
                    <div className="rounded-lg border border-neutral-800 bg-neutral-900 p-4">
                      <div className="text-sm font-semibold text-neutral-100">Priorities</div>
                      <div className="mt-1 text-sm text-neutral-300">
                        What to fix first for impact, not busywork.
                      </div>
                    </div>
                    <div className="rounded-lg border border-neutral-800 bg-neutral-900 p-4">
                      <div className="text-sm font-semibold text-neutral-100">Roadmap</div>
                      <div className="mt-1 text-sm text-neutral-300">
                        A practical sequence to connect ads, tracking/attribution, and conversion.
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 text-sm text-neutral-300">
                    Built by Sergey Liashenko and Alexey Soldov&mdash;operators who&rsquo;ve engineered performance systems for more than 12 years.
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

