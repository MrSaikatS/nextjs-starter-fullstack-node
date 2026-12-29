import { Geist_Mono, Noto_Sans, Nunito_Sans } from "next/font/google";

export const nunitoSans = Nunito_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const notoSansHeading = Noto_Sans({
  subsets: ["latin"],
  variable: "--font-heading",
});

export const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});
