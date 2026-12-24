"use client";

import NextLink from "next/link";
import type { ComponentProps } from "react";

import { useLocale } from "@/lib/locale";

// Keeps the /ng/en prefix on site links.
export default function LocalLink({ href, ...rest }: ComponentProps<typeof NextLink>) {
  const { href: local } = useLocale();
  return <NextLink href={typeof href === "string" ? local(href) : href} {...rest} />;
}
