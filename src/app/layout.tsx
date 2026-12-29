import Header from "@/components/Layout/Header";
import ThemeProvider from "@/components/Providers/ThemeProvider";
import { Toaster } from "@/components/shadcnui/toast";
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

const RootLayout = ({ children }: LayoutProps<"/">) => {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "h-full antialiased",
        nunitoSans.variable,
        notoSansHeading.variable,
        geistMono.variable,
      )}>
      <body className="flex min-h-full flex-col">
        <ThemeProvider>
          <Header />
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
};

export default RootLayout;
