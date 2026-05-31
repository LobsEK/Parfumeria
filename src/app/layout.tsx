import type { Metadata } from "next";
import "./globals.css";
import { LangProvider } from "@/lib/lang-context";
import SessionProviderWrapper from "@/components/SessionProviderWrapper";

export const metadata: Metadata = {
  title: "Parfuméria Victória — Prémiové parfémy od roku 1996",
  description: "Parfuméria Victória v Trenčíne. Od roku 1996 ponúkame prémiové parfémy, starostlivosť o pleť a odborné poradenstvo.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sk">
      <body>
        <SessionProviderWrapper>
          <LangProvider>{children}</LangProvider>
        </SessionProviderWrapper>
      </body>
    </html>
  );
}
