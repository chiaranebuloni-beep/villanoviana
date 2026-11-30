import Vista from '@/viste/Vino';
import { meta } from '@/lib/meta';
import { SLUG, vini } from '@/lib/vini';

export const dynamicParams = false;
export const generateStaticParams = () => SLUG.map((slug) => ({ slug }));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  return meta('it', 'vini', vini('it').find((v) => v.slug === slug));
}

export default async function Pagina({ params }) {
  const { slug } = await params;
  return <Vista l="it" slug={slug} />;
}
