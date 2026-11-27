
"use client";

/**
 * Footer — Responsive, accessible footer for Mahmudul Hasan's portfolio.
 *
 * Features:
 * - Deep navy and emerald design.
 * - Dynamic developer name, role, and current year.
 * - GitHub and LinkedIn links from lib/data.ts.
 * - Functional back-to-top navigation.
 * - Accessible semantic markup.
 * - Hydration-safe current year with deferred client-side update.
 */

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { siteConfig } from "@/lib/data";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";

const FOOTER_NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
] as const;

export default function Footer() {
  const [currentYear, setCurrentYear] = useState(2026);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setCurrentYear(new Date().getFullYear());
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, []);

  const hasGithub = Boolean(siteConfig.github?.trim());
  const hasLinkedin = Boolean(siteConfig.linkedin?.trim());

  return (
    <footer
      role="contentinfo"
      aria-label="Site footer"
      className="border-t border-border bg-surface/70 px-6 py-12"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center justify-between gap-8 border-b border-border/50 pb-8 md:flex-row">
          {/* Brand and Tagline */}
          <div className="flex flex-col items-center gap-2 text-center md:items-start md:text-left">
            <Link
              href="#hero"
              className="rounded text-lg font-bold tracking-tight text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              aria-label={`${siteConfig.name}, scroll to top`}
            >
              <span className="text-primary" aria-hidden="true">
                {"<"}
              </span>
              MH
              <span className="text-primary" aria-hidden="true">
                {"/>"}
              </span>
            </Link>

            <p className="max-w-sm text-xs text-muted sm:text-sm">
              {siteConfig.role} building responsive web applications with
              React, Next.js, Node.js, Express.js, and MongoDB.
            </p>
          </div>

          {/* Quick Navigation Links */}
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap justify-center gap-6 text-sm font-medium text-muted">
              {FOOTER_NAV_LINKS.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="rounded transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social Links and Back to Top */}
          <div className="flex items-center gap-3">
            {hasGithub && (
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile (opens in new tab)"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted transition-all duration-200 hover:scale-105 hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <GitHubIcon size={16} aria-hidden="true" />
              </a>
            )}

            {hasLinkedin && (
              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile (opens in new tab)"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted transition-all duration-200 hover:scale-105 hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <LinkedInIcon size={16} aria-hidden="true" />
              </a>
            )}

            <a
              href="#hero"
              aria-label="Back to top of page"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background/50 px-3 py-2 text-xs font-medium text-muted transition-all duration-200 hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span>Top</span>
              <ArrowUp size={13} aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Copyright Notice */}
        <div className="flex flex-col items-center justify-between gap-3 pt-6 text-center text-xs text-muted/80 sm:flex-row sm:text-left">
          <p>
            © {currentYear} {siteConfig.name}. Designed &amp; built with
            Next.js, TypeScript &amp; Tailwind CSS.
          </p>

          <p className="text-muted/60">
            Based in {siteConfig.location}
          </p>
        </div>
      </div>
    </footer>
  );
}
