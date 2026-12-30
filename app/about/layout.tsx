import { generateSeoMetadata } from "@/lib/seo";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  return await generateSeoMetadata('Page', 'about', {
    title: 'About onyt — Digital Growth Studio',
    description: 'A creative growth studio where performance, brand and technology come together to build what’s next. Nocturnal obsidian precision with kinetic ignition.',
  });
}

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

