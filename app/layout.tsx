import "./globals.css";
import type { Metadata } from "next";
import { site } from "@/config";
export const metadata: Metadata = {
  title: `${site.name} | ${site.role}`,
  description: `${site.name}: SOC operations, OT security, threat detection and incident response.`,
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
