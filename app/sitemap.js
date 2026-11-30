import { ROTTE, LINGUE, percorsoVino } from '@/lib/rotte';
import { SLUG } from '@/lib/vini';
import { SITO } from '@/lib/meta';

export const dynamic = 'force-static';

export default function sitemap() {
  return LINGUE.flatMap((l) => [...Object.values(ROTTE).map((r) => r[l]), ...SLUG.map((s) => percorsoVino(l, s))])
    .map((p) => ({ url: `${SITO}${p}` }));
}
