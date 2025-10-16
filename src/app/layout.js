import { Inter } from 'next/font/google';
import "./globals.css";
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'MoneySmart KE - Financial Literacy & Smart Money Tools',
  description: 'Take control of your money with simple guides, smart tools, and real results. Financial literacy for Kenya and beyond.',
  keywords: 'personal finance kenya, loan apps kenya, saving tips, investment kenya, CRB clearing, SACCOs kenya',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased bg-gray-50`}>
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}