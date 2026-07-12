import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Archivo, Poppins } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/lib/auth";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });
// Body font on the landing — matches infisical.com exactly (Poppins).
const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: ["400", "500", "600", "700"],
});
// Landing display headings — neutral grotesque standing in for infisical's
// proprietary "Alliance"; weight 600 to match their heading treatment.
const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: "SentinelDebugger",
  description: "AI server debugger you talk to",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`theme-light ${inter.variable} ${mono.variable} ${archivo.variable} ${poppins.variable}`}>
      <body>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
