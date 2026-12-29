import { geistMono, notoSansHeading, nunitoSans } from "@/lib/fonts";
import { cn } from "@/lib/utils";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Next.js Starter Fullstack",
    template: "%s | Next.js Starter Fullstack",
  },
  description: "Production-ready fullstack Next.js starter template",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn(
        "h-full antialiased",
        nunitoSans.variable,
        notoSansHeading.variable,
        geistMono.variable,
      )}>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
