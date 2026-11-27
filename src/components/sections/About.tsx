
"use client";

/**
 * About — Section presenting Mahmudul Hasan's background,
 * development focus, and working philosophy as a junior full stack developer.
 *
 * Requirements:
 * - Honest junior-level positioning.
 * - Highlights frontend and backend development skills.
 * - Responsive two-column layout.
 * - Accessible semantic markup and reduced-motion support.
 * - Profile information sourced from lib/data.ts.
 */

import Image from "next/image";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import {
  MapPin,
  Code2,
  BookOpen,
  Layers,
  CheckCircle2,
} from "lucide-react";

import { siteConfig } from "@/lib/data";
import SectionHeader from "@/components/ui/SectionHeader";

const CARD_VARIANTS: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export default function About() {
  const prefersReducedMotion = useReducedMotion();

  const motionProps = {
    initial: prefersReducedMotion ? (false as const) : "hidden",
    whileInView: "visible",
    viewport: { once: true, margin: "-80px" },
    variants: CARD_VARIANTS,
  };

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative border-t border-border/50 px-6 py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="About Me"
          title="Turning ideas into functional web experiences"
          description="My journey as a junior full stack developer, the technologies I work with, and my approach to building web applications."
        />

        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Profile Card */}
          <motion.div
            {...motionProps}
            className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-border bg-surface p-6 sm:p-8 lg:col-span-5"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-36 w-36 rounded-full bg-primary/10 blur-2xl"
            />

            <div>
              <div className="relative mb-6 h-48 w-40 shrink-0 overflow-hidden rounded-2xl border border-primary/20 bg-primary/10 shadow-sm sm:h-56 sm:w-44">
                <Image
                  src="/images/profile.jpg"
                  alt={`Profile photo of ${siteConfig.name}`}
                  fill
                  sizes="(max-width: 640px) 160px, 176px"
                  className="object-cover object-top"
                  priority
                />
              </div>

              <div className="mb-6">
                <h3 className="text-xl font-bold text-foreground sm:text-2xl">
                  {siteConfig.name}
                </h3>

                <p className="mt-1 text-sm font-medium text-primary sm:text-base">
                  {siteConfig.role}
                </p>

                <div className="mt-2 flex items-center gap-1.5 text-xs text-muted sm:text-sm">
                  <MapPin
                    size={14}
                    className="shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <span>{siteConfig.location}</span>
                </div>
              </div>
            </div>

            <div className="mt-auto space-y-4 border-t border-border/60 pt-5 text-sm">
              <div>
                <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-muted">
                  Primary Focus
                </span>
                <p className="font-medium text-foreground">
                  Full-Stack Web Development
                </p>
              </div>

              <div>
                <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-muted">
                  Technology Stack
                </span>
                <p className="font-medium text-foreground">
                  React, Next.js, TypeScript, Node.js, Express.js & MongoDB
                </p>
              </div>

              <div>
                <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-muted">
                  Current Status
                </span>

                <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
                  <span
                    className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary"
                    aria-hidden="true"
                  />
                  Open to junior developer opportunities
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Bio and Core Values */}
          <div className="space-y-6 lg:col-span-7">
            <motion.div
              {...motionProps}
              className="space-y-4 text-base leading-relaxed text-muted sm:text-lg"
            >
              {siteConfig.bio.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </motion.div>

            <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2">
              <motion.div
                {...motionProps}
                className="rounded-xl border border-border/70 bg-surface/60 p-5 transition-colors hover:border-primary/40"
              >
                <div className="mb-2 flex items-center gap-3">
                  <div
                    className="rounded-lg bg-primary/10 p-2 text-primary"
                    aria-hidden="true"
                  >
                    <Code2 size={18} />
                  </div>

                  <h4 className="text-sm font-semibold text-foreground sm:text-base">
                    Practical Development
                  </h4>
                </div>

                <p className="text-xs leading-normal text-muted sm:text-sm">
                  Building functional web applications with reusable
                  components, REST APIs, and maintainable code.
                </p>
              </motion.div>

              <motion.div
                {...motionProps}
                className="rounded-xl border border-border/70 bg-surface/60 p-5 transition-colors hover:border-primary/40"
              >
                <div className="mb-2 flex items-center gap-3">
                  <div
                    className="rounded-lg bg-primary/10 p-2 text-primary"
                    aria-hidden="true"
                  >
                    <BookOpen size={18} />
                  </div>

                  <h4 className="text-sm font-semibold text-foreground sm:text-base">
                    Continuous Learning
                  </h4>
                </div>

                <p className="text-xs leading-normal text-muted sm:text-sm">
                  Improving development skills through hands-on projects,
                  problem-solving, and official documentation.
                </p>
              </motion.div>

              <motion.div
                {...motionProps}
                className="rounded-xl border border-border/70 bg-surface/60 p-5 transition-colors hover:border-primary/40"
              >
                <div className="mb-2 flex items-center gap-3">
                  <div
                    className="rounded-lg bg-primary/10 p-2 text-primary"
                    aria-hidden="true"
                  >
                    <Layers size={18} />
                  </div>

                  <h4 className="text-sm font-semibold text-foreground sm:text-base">
                    Full-Stack Approach
                  </h4>
                </div>

                <p className="text-xs leading-normal text-muted sm:text-sm">
                  Working across frontend interfaces, backend services,
                  database operations, and API integration.
                </p>
              </motion.div>

              <motion.div
                {...motionProps}
                className="rounded-xl border border-border/70 bg-surface/60 p-5 transition-colors hover:border-primary/40"
              >
                <div className="mb-2 flex items-center gap-3">
                  <div
                    className="rounded-lg bg-primary/10 p-2 text-primary"
                    aria-hidden="true"
                  >
                    <CheckCircle2 size={18} />
                  </div>

                  <h4 className="text-sm font-semibold text-foreground sm:text-base">
                    Quality & Collaboration
                  </h4>
                </div>

                <p className="text-xs leading-normal text-muted sm:text-sm">
                  Valuing readable code, responsive interfaces, feedback,
                  and collaborative problem-solving.
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
