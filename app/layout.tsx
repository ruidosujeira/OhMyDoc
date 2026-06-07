import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

export const metadata: Metadata = {
  title: "OhMyDoc — Comunidade brasileira de programação",
  description:
    "Comunidade brasileira de programação — conteúdo, discussões e troca entre devs. Tire dúvidas, compartilhe conhecimento e evolua na carreira.",
  keywords: ["programação", "fórum", "comunidade", "desenvolvedores", "devs", "brasil", "java"],
  openGraph: {
    title: "OhMyDoc — Comunidade brasileira de programação",
    description:
      "Comunidade brasileira de programação — conteúdo, discussões e troca entre devs.",
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
