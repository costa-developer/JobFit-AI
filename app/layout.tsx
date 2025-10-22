// app/layout.tsx
import './globals.css';
import ClientLayout from './clientLayout';
import { Analytics } from "@vercel/analytics/next"

export const metadata = {
  title: 'AI Resume Analyzer',
  description: 'Analyze resumes using AI',
  icons: {
    icon: '/favicon.png',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ClientLayout>{children}</ClientLayout>
        <Analytics />
      </body>
    </html>
  );
}
