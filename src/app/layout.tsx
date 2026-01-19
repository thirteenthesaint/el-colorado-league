import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Sidebar from '@/components/Sidebar';
import RightSidebar from '@/components/RightSidebar';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'El Colorado League | Official Website',
  description: "Bungoma County's premier football competition - El Colorado League. View fixtures, standings, teams, and player statistics.",
  keywords: ['El Colorado League', 'Bungoma', 'Kenya', 'Football', 'Soccer', 'League'],
  openGraph: {
    title: 'El Colorado League | Official Website',
    description: "Bungoma County's premier football competition",
    type: 'website',
    locale: 'en_US',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="flex min-h-screen">
          <Sidebar />
          <main className="flex-1 ml-20 lg:ml-64 xl:mr-80">
            {children}
          </main>
          <RightSidebar />
        </div>
      </body>
    </html>
  );
}
