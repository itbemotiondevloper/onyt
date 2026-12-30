import React from 'react';
import { generateSeoMetadata } from "@/lib/seo";

export async function generateMetadata() {
  return await generateSeoMetadata('Page', 'contact', {
    title: 'Contact Us | onyt',
    description: 'Get in touch with the onyt team to collaborate, engineer digital experiences, and accelerate growth.',
  });
}

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
