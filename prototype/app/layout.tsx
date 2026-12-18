import type { Metadata } from "next";
import "./globals.css";
import { headers } from 'next/headers';

export const metadata: Metadata = {
  title: "Chen Lu",
  description: "Field research, public knowledge, and human–AI systems.",
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const path = (await headers()).get('x-portfolio-path') ?? '/';
  return <html lang={path === '/zh' || path.startsWith('/zh/') ? 'zh-CN' : 'en'}><body>{children}</body></html>;
}
