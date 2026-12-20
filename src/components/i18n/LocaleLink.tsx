"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { useI18n } from "@/components/i18n/LocaleProvider";

export function LocaleLink({ href, ...props }: ComponentProps<typeof Link>) {
  const { href: localize } = useI18n();
  const localized = typeof href === "string" ? localize(href) : href;
  return <Link href={localized} {...props} />;
}
