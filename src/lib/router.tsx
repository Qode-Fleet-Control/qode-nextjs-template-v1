"use client";

// The one place the app shell touches the router. Each devfab starter has its own copy of
// this file (wouter, Next.js or React Router); everything in components/layout imports
// from it, so the shell is the same code in every starter. This one is Next.js (App Router).
import NextLink from "next/link";
import { usePathname as useNextPathname } from "next/navigation";
import type { ComponentProps } from "react";

export function Link({ href, ...props }: ComponentProps<"a"> & { href: string }) {
  return <NextLink href={href} {...props} />;
}

export function usePathname(): string {
  return useNextPathname() ?? "/";
}
