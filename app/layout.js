import { Bebas_Neue, Roboto } from 'next/font/google';
import 'bootstrap/dist/css/bootstrap.min.css';
import './globals.css';

const bebasNeue = Bebas_Neue({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-bebas-neue',
  display: 'swap',
});

const roboto = Roboto({
  weight: ['400', '500', '700'],
  subsets: ['latin'],
  variable: '--font-roboto',
  display: 'swap',
});

export const metadata = {
  title: 'Eddy\'s Garden Services - Professional Garden Maintenance in Shepperton',
  description: 'Over 10 years of experience providing reliable lawn mowing, hedge trimming, and general gardening services in Shepperton. Get a free quote today!',
  keywords: 'garden maintenance, lawn mowing, hedge trimming, shepperton gardening, professional gardening services',
  authors: [{ name: 'Eddy\'s Garden Services' }],
  openGraph: {
    title: 'Eddy\'s Garden Services - Professional Garden Maintenance',
    description: 'Exceptional garden maintenance in Shepperton with over 10 years of experience',
    url: 'https://eddysgardenservices.com',
    siteName: 'Eddy\'s Garden Services',
    locale: 'en_GB',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${bebasNeue.variable} ${roboto.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="theme-color" content="#C8EEAF" />
      </head>
      <body className={roboto.className}>
        {children}
        {/* Google Analytics - Replace with actual ID */}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'GA_MEASUREMENT_ID');
            `,
          }}
        />
      </body>
    </html>
  );
}