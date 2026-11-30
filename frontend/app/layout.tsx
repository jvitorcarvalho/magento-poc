import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Magento PoC — Next.js",
  description: "PoC de integração Next.js + Magento GraphQL",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
