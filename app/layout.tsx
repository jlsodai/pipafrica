import './globals.css';
import type { Metadata } from 'next';
import {
  Inter,
  DM_Sans,
  Lora,
  Nunito,
  Libre_Baskerville,
} from 'next/font/google';
import { ThemeProvider } from '@/components/theme-provider';
import { cn } from '@/lib/utils';
import Navbar from '@/components/navbar';
import Footer from '@/components/footer';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-dm-sans' });
const lora = Lora({ subsets: ['latin'], variable: '--font-lora' });
const nunito = Nunito({ subsets: ['latin'], variable: '--font-nunito' });
const libreBaskerville = Libre_Baskerville({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-libre-baskerville',
});

export const metadata: Metadata = {
  title:
    'Property Insight Pro | Real Estate Intelligence for African Investors',
  description:
    'Empowering African real estate investors with institutional-grade market intelligence and climate risk insights.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          inter.variable,
          dmSans.variable,
          lora.variable,
          nunito.variable,
          libreBaskerville.variable,
          'font-sans antialiased'
        )}
      >
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
