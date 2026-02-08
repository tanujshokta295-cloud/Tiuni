import './globals.css';
import { Toaster } from 'sonner';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Tiuni - Free Education Resources for Indian Students',
  description: 'Discover free, high-quality learning resources and scholarships for Class 10, 12, Graduation, and Post-graduation students across India.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="min-h-screen flex flex-col">
          <Navigation />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
        <Toaster position="top-center" />
      </body>
    </html>
  );
}