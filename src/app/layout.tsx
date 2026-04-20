import type { Metadata } from "next";
import "./globals.css";
import { ApolloClientProvider } from "@/lib/apolloProvider";

export const metadata: Metadata = {
  title: "Rick & Morty — GraphQL",
  description: "Rick and Morty character explorer powered by GraphQL Codegen",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>
        <ApolloClientProvider>
          {children}
        </ApolloClientProvider>
      </body>
    </html>
  );
}
