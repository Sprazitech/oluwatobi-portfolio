import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Oluwatobi Solarin | AI Engineer · Cloud & DevOps",
  description: "Portfolio of Oluwatobi Solarin, AI Engineer and Cloud/DevOps professional focused on LLM integration, RAG, FastAPI, REST APIs, and reliable AWS infrastructure.",
  openGraph: {
    title: "Oluwatobi Solarin | AI Engineer · Cloud & DevOps",
    description: "Building practical AI-powered applications and reliable cloud infrastructure.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
