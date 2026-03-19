import type { Metadata } from "next";import "./globals.css";
export const metadata: Metadata = { title: "NEIGHBOR — Hyper-Local Community Network", description: "Your neighborhood, connected. Borrow, recommend, hire, celebrate." };
export default function RootLayout({ children }: { children: React.ReactNode }) { return <html lang="en" className="h-full antialiased"><body className="min-h-full flex flex-col bg-[#1A1510] text-[#F8FAFC] font-sans">{children}</body></html>; }
