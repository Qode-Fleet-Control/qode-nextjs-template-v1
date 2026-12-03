import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Providers } from "@/components/providers";
import { site } from "@/config/site";
import "./globals.css";

// The browser title comes from config/site.ts: rename the app there.
export const metadata: Metadata = {
  title: site.name,
  description: site.description,
};

// Sets the `dark` class before the first paint, so a dark-mode visitor never sees a light
// flash. Same storage key and rules as components/theme-provider.tsx, which takes over after.
const themeScript = `(function(){try{var t=localStorage.getItem("theme");var d=t==="dark"||((t!=="light")&&window.matchMedia("(prefers-color-scheme: dark)").matches);var r=document.documentElement;r.classList.toggle("dark",d);r.style.colorScheme=d?"dark":"light";}catch(e){}})();`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
