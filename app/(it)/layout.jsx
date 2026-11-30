import Guscio from '@/components/Guscio';
import { BASE } from '@/lib/meta';

export const metadata = BASE;

export default function Layout({ children }) {
  return <Guscio l="it">{children}</Guscio>;
}
