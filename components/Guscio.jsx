import { Cormorant_Garamond, Montserrat } from 'next/font/google';
import Header from './Header';
import Footer from './Footer';
import Chat from './Chat';
import Scorrimento from './Scorrimento';
import { LinguaProvider } from './Lingua';
import '@/app/globals.css';

const serif = Cormorant_Garamond({ subsets: ['latin'], weight: ['300', '400', '500', '600', '700'], style: ['normal', 'italic'], variable: '--serif' });
const sans = Montserrat({ subsets: ['latin'], weight: ['300', '400', '500', '600'], variable: '--sans' });

/** Struttura comune a tutte le pagine di una lingua. */
export default function Guscio({ l, children }) {
  return (
    <html lang={l} className={`${serif.variable} ${sans.variable}`} data-scroll-behavior="smooth">
      <body>
        <LinguaProvider l={l}>
          <Scorrimento />
          <Header />
          <main>{children}</main>
          <Footer l={l} />
          <Chat />
        </LinguaProvider>
      </body>
    </html>
  );
}
