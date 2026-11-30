import Hero from '@/components/Hero';
import Vini from '@/components/Vini';
import Tenuta from '@/components/Tenuta';
import Galleria from '@/components/Galleria';
import Esperienze from '@/components/Esperienze';
import Dispensa from '@/components/Dispensa';
import Invito from '@/components/Invito';
import { fotoSrc, videoHero, fotoEsperienze, fotoGalleria } from '@/lib/foto';

export default function Home({ l }) {
  return (
    <>
      <Hero foto={fotoSrc('hero')} video={videoHero()} />
      <Tenuta foto={fotoSrc('tenuta')} />
      <Esperienze foto={fotoEsperienze()} />
      <Vini />
      <Galleria foto={fotoGalleria()} />
      <Dispensa olio={fotoSrc('olio')} aceto={fotoSrc('aceto')} />
      <Invito l={l} />
    </>
  );
}
