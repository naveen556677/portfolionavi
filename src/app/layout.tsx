import type { Metadata, Viewport } from 'next';
import { Inter, Space_Grotesk, Playfair_Display, JetBrains_Mono } from 'next/font/google';
import { Providers } from './providers';
import '@/styles/globals.scss';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-space-grotesk',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  display: 'swap',
  variable: '--font-playfair',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-jetbrains-mono',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://naveenkumar.dev'),
  title: 'Naveenkumar S | Software Developer — React.js, React Native & Next.js',
  description:
    'Software Developer with 1.5+ years of hands-on experience in building scalable web and cross-platform mobile applications. Specialized in real-time logistics, e-commerce, Google Maps API, Razorpay, and Firebase.',
  keywords: [
    'Naveenkumar S',
    'Software Developer',
    'React.js Developer',
    'React Native Developer',
    'Next.js Developer',
    'Frontend Engineer',
    'Full Stack Developer',
    'Kriha IT Solutions',
    'Venba Logistics',
    'EM Agri Goat Farm',
    'WebSockets',
    'Redux-Saga',
  ],
  authors: [{ name: 'Naveenkumar S' }],
  creator: 'Naveenkumar S',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://naveenkumar.dev',
    title: 'Naveenkumar S | Software Developer',
    description:
      'Portfolio of Naveenkumar S — Software Developer specializing in React.js, React Native, and Next.js.',
    siteName: 'Naveenkumar S Portfolio',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 675,
        alt: 'Naveenkumar S — Software Developer Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Naveenkumar S | Software Developer',
    description:
      'Software Developer with 1.5+ years of experience in React.js, React Native, and Next.js.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F6F1E7' },
    { media: '(prefers-color-scheme: dark)', color: '#08101E' },
  ],
  width: 'device-width',
  initialScale: 1,
};

const PRE_HYDRATION_SCRIPT = `(function(){try{var t=['amber','paper','sage','cobalt','espresso'];var f=['inter','space-grotesk','playfair','jetbrains-mono'];var st=localStorage.getItem('naveen-portfolio-theme');var sf=localStorage.getItem('naveen-portfolio-font');var r=document.documentElement;r.setAttribute('data-theme',t.indexOf(st)!==-1?st:'paper');r.setAttribute('data-font',f.indexOf(sf)!==-1?sf:'jetbrains-mono');}catch(e){}})();`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-theme="paper"
      data-font="jetbrains-mono"
      className={`${inter.variable} ${spaceGrotesk.variable} ${playfair.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: PRE_HYDRATION_SCRIPT }} />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
