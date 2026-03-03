import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from '@/contexts/AuthContext'
import { ToastProvider } from '@/contexts/ToastContext'
import LayoutShell from '@/components/layout/LayoutShell'

export const metadata: Metadata = {
  title: "SkillLearn - Online Training Platform",
  description: "Empower your career with high-quality online courses and live classes from industry experts. Learn web development, data science, mobile development, and more.",
  keywords: "online courses, training, education, programming, data science, web development, mobile development",
  authors: [{ name: "SkillLearn Team" }],
  openGraph: {
    title: "SkillLearn - Online Training Platform",
    description: "Empower your career with high-quality online courses and live classes from industry experts.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "SkillLearn - Online Training Platform",
    description: "Empower your career with high-quality online courses and live classes from industry experts.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background text-foreground">
        <AuthProvider>
          <ToastProvider>
            <LayoutShell>
              {children}
            </LayoutShell>
          </ToastProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
