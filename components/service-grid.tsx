"use client";

import { useId, useState, type ComponentType, type SVGProps } from "react";
import {
  ArrowIcon,
  BagIcon,
  BookIcon,
  BriefcaseIcon,
  CheckIcon,
  ChevronDownIcon,
  CopyIcon,
  DropIcon,
  MailIcon,
  PenIcon,
  PosterIcon,
  PrinterIcon,
  RefreshIcon,
  ShieldIcon,
  SparkIcon,
} from "./icons";

type Icon = ComponentType<SVGProps<SVGSVGElement>>;

// An icon for each service name in content/site.ts (anything new gets a tick).
const icons: Record<string, Icon> = {
  Printing: PrinterIcon,
  Copying: CopyIcon,
  "Posters up to A0": PosterIcon,
  Binding: BookIcon,
  Laminating: ShieldIcon,
  Design: SparkIcon,
  Emailing: MailIcon,
  Original: DropIcon,
  Remanufactured: RefreshIcon,
  Generic: DropIcon,
  Refills: RefreshIcon,
  "Back to school": BagIcon,
  "Back to work": BriefcaseIcon,
  "Pens and everyday items": PenIcon,
};

/** How many cards show before "Load more": two full rows of three. */
const FIRST = 6;

// Tailwind needs full class names, so the "fill the row" spans are listed here.
const spanLg = ["lg:col-span-3", "lg:col-span-2", "lg:col-span-1"]; // index = items % 3
const spanSm = ["sm:col-span-2", "sm:col-span-1"]; // index = items % 2

export function ServiceGrid({
  items,
  ctaHref,
  ctaLabel,
  ctaExternal,
}: {
  items: readonly { name: string; text: string }[];
  ctaHref: string;
  ctaLabel: string;
  ctaExternal?: boolean;
}) {
  const [expanded, setExpanded] = useState(false);
  const gridId = useId();
  const hasMore = items.length > FIRST;
  const visible = expanded || !hasMore ? items : items.slice(0, FIRST);
  const showCta = expanded || !hasMore;

  // The last card stretches to finish the row, so every row ends flush.
  const ctaSpan = `col-span-1 ${spanSm[visible.length % 2]} ${spanLg[visible.length % 3]}`;

  return (
    <>
      <ul id={gridId} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
        {visible.map((item, i) => {
          const Icon = icons[item.name] ?? CheckIcon;
          return (
            <li
              key={item.name}
              className={`group flex flex-col rounded-2xl border border-line bg-white p-7 transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-ink/25 hover:shadow-[0_18px_40px_-28px_rgb(0_0_0/0.4)] ${
                i >= FIRST ? "enter" : ""
              }`}
              style={i >= FIRST ? { ["--i" as string]: i - FIRST } : undefined}
            >
              <div className="flex items-start justify-between">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-ink" aria-hidden="true">
                  <Icon width={22} height={22} />
                </span>
                <span className="text-sm font-[600] tabular-nums text-muted">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <h3 className="mt-8 text-xl font-[580] tracking-[-0.015em]">{item.name}</h3>
              <p className="mt-2 text-muted">{item.text}</p>
            </li>
          );
        })}

        {showCta && (
          <li className={`${ctaSpan} ${expanded ? "enter" : ""}`} style={expanded ? { ["--i" as string]: visible.length - FIRST } : undefined}>
            <a
              href={ctaHref}
              {...(ctaExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="on-dark group flex h-full min-h-[13rem] flex-col justify-between gap-8 rounded-2xl bg-ink p-7 text-white transition-transform duration-300 hover:-translate-y-0.5"
            >
              <span className="text-sm font-[600] uppercase tracking-[0.14em] text-accent">Need something else?</span>
              <span className="flex items-end justify-between gap-6">
                <span className="max-w-xs text-2xl font-[520] leading-tight tracking-[-0.02em]">{ctaLabel}</span>
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent text-ink transition-transform duration-300 group-hover:translate-x-1">
                  <ArrowIcon />
                </span>
              </span>
            </a>
          </li>
        )}
      </ul>

      {hasMore && (
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            className="btn btn-secondary min-w-56"
            aria-expanded={expanded}
            aria-controls={gridId}
            onClick={() => setExpanded((v) => !v)}
          >
            {expanded ? "Show fewer services" : `Load more services (${items.length - FIRST})`}
            <ChevronDownIcon className={`transition-transform duration-300 ${expanded ? "rotate-180" : ""}`} />
          </button>
        </div>
      )}
    </>
  );
}
