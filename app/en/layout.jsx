import Guscio from '@/components/Guscio';

export const metadata = { metadataBase: new URL('https://villanoviana.it') };

export default function Layout({ children }) {
  return <Guscio l="en">{children}</Guscio>;
}
