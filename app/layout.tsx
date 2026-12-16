import type { Metadata } from "next";
import SiteHeader from "./site-header";
import SiteFooter from "./site-footer";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Dito Sa Bataan", template: "%s | Dito Sa Bataan" },
  description: "Explore the stories, places, food, and heritage of Bataan.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return <html lang="en"><body><SiteHeader /><main id="main-content">{children}</main><SiteFooter /></body></html>;
}
