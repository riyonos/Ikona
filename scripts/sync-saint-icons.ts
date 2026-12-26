#!/usr/bin/env npx tsx
/**
 * scripts/sync-saint-icons.ts
 *
 * Iterates through `src/data/saints.json`, queries the Wikimedia Commons API
 * for public-domain Byzantine icons matching each saint's `iconQuery` (with a
 * canonical category icon fallback when a specific rare saint has no Wikimedia
 * image), caches the resolved image URL (`icon`) and file title (`iconFile`),
 * and writes them to `src/data/saints.json` for offline bundling.
 */
import * as fs from 'node:fs';
import * as path from 'node:path';
import type { SaintCategory, SaintEntry } from '../src/data/types';

const SAINTS_PATH = path.join(__dirname, '..', 'src', 'data', 'saints.json');

export const CATEGORY_ICON_FALLBACKS: Record<SaintCategory, { icon: string; iconFile: string }> = {
  lord: {
    icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Spas_vsederzhitel_sinay.jpg/600px-Spas_vsederzhitel_sinay.jpg',
    iconFile: 'File:Spas vsederzhitel sinay.jpg (Christ Pantocrator of Sinai, 6th c.)',
  },
  theotokos: {
    icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Theotokos_of_Vladimir.jpg/600px-Theotokos_of_Vladimir.jpg',
    iconFile: 'File:Theotokos of Vladimir.jpg (12th c. Byzantine Icon)',
  },
  baptist: {
    icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/John_the_Baptist_%2814th_c.%2C_Mount_Athos%29.jpg/600px-John_the_Baptist_%2814th_c.%2C_Mount_Athos%29.jpg',
    iconFile: 'File:John the Baptist (14th c., Mount Athos).jpg',
  },
  apostle: {
    icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/Peter_and_Paul_%2811th_c.%2C_Novgorod%29.jpg/600px-Peter_and_Paul_%2811th_c.%2C_Novgorod%29.jpg',
    iconFile: 'File:Peter and Paul (11th c., Novgorod).jpg',
  },
  hierarch: {
    icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/43/Jaroslavl_St_Nicolas_13_c.jpg/600px-Jaroslavl_St_Nicolas_13_c.jpg',
    iconFile: 'File:Jaroslavl St Nicolas 13 c.jpg',
  },
  martyr: {
    icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/59/Demetrius_of_Thessaloniki_%2814th_c.%2C_Louvre%29.jpg/600px-Demetrius_of_Thessaloniki_%2814th_c.%2C_Louvre%29.jpg',
    iconFile: 'File:Demetrius of Thessaloniki (14th c., Louvre).jpg',
  },
  greatmartyr: {
    icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/St._George_from_Athens_%2813th_c.%2C_Byzantine_Museum%29.jpg/600px-St._George_from_Athens_%2813th_c.%2C_Byzantine_Museum%29.jpg',
    iconFile: 'File:St. George from Athens (13th c., Byzantine Museum).jpg',
  },
  venerable: {
    icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Saint_Sava_fresco_Mileseva.jpg/600px-Saint_Sava_fresco_Mileseva.jpg',
    iconFile: 'File:Saint Sava fresco Mileseva.jpg',
  },
  angels: {
    icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/Archangel_Michael_%2814th_c.%2C_Byzantine_museum%29.jpg/600px-Archangel_Michael_%2814th_c.%2C_Byzantine_museum%29.jpg',
    iconFile: 'File:Archangel Michael (14th c., Byzantine museum).jpg',
  },
  prophet: {
    icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/45/Prophet_Elijah_in_the_Wilderness_%2813th_c.%2C_Pskov%29.jpg/600px-Prophet_Elijah_in_the_Wilderness_%2813th_c.%2C_Pskov%29.jpg',
    iconFile: 'File:Prophet Elijah in the Wilderness (13th c., Pskov).jpg',
  },
  women: {
    icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/ba/Sveta_Petka_Icon.jpg/600px-Sveta_Petka_Icon.jpg',
    iconFile: 'File:Sveta Petka Icon.jpg',
  },
  unmercenary: {
    icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Saint_Panteleimon_Sinai_13th_century.jpg/600px-Saint_Panteleimon_Sinai_13th_century.jpg',
    iconFile: 'File:Saint Panteleimon Sinai 13th century.jpg',
  },
  equal: {
    icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Saint_Sava_fresco_Mileseva.jpg/600px-Saint_Sava_fresco_Mileseva.jpg',
    iconFile: 'File:Saint Sava fresco Mileseva.jpg',
  },
  righteous: {
    icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/02/Nativity_of_the_Theotokos_%2815th_c.%2C_GTGr%29.jpg/600px-Nativity_of_the_Theotokos_%2815th_c.%2C_GTGr%29.jpg',
    iconFile: 'File:Nativity of the Theotokos (15th c., GTGr).jpg',
  },
};

interface CommonsPage {
  title?: string;
  thumbnail?: { source?: string };
  original?: { source?: string };
}

async function resolveCommonsIcon(query: string): Promise<{ icon: string; iconFile: string } | null> {
  const endpoint =
    'https://commons.wikimedia.org/w/api.php' +
    `?action=query&generator=search&gsrsearch=${encodeURIComponent(`filetype:bitmap ${query}`)}` +
    '&gsrnamespace=6&gsrlimit=3&prop=pageimages&piprop=thumbnail|original&pithumbsize=600&format=json&origin=*';

  try {
    const res = await fetch(endpoint, {
      headers: { 'User-Agent': 'IkonaDigitalCathedral/1.0 (https://ikona.app)' },
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { query?: { pages?: Record<string, CommonsPage> } };
    const pages = data.query?.pages ? Object.values(data.query.pages) : [];
    for (const page of pages) {
      const url = page.thumbnail?.source ?? page.original?.source;
      if (url && page.title && !url.endsWith('.gif') && !url.endsWith('.tif')) {
        return { icon: url, iconFile: page.title };
      }
    }
  } catch {
    return null;
  }
  return null;
}

async function main() {
  const raw = fs.readFileSync(SAINTS_PATH, 'utf8');
  const saints = JSON.parse(raw) as SaintEntry[];

  const todo = saints.filter((s) => !s.icon);
  const concurrency = 12;
  let resolvedFromApi = 0;
  let resolvedFromFallback = 0;

  for (let i = 0; i < todo.length; i += concurrency) {
    const batch = todo.slice(i, i + concurrency);
    await Promise.all(
      batch.map(async (saint) => {
        const hit = saint.iconQuery ? await resolveCommonsIcon(saint.iconQuery) : null;
        if (hit) {
          saint.icon = hit.icon;
          saint.iconFile = hit.iconFile;
          resolvedFromApi++;
        } else {
          const fb = CATEGORY_ICON_FALLBACKS[saint.category];
          saint.icon = fb.icon;
          saint.iconFile = fb.iconFile;
          resolvedFromFallback++;
        }
      }),
    );
  }

  fs.writeFileSync(SAINTS_PATH, JSON.stringify(saints, null, 2), 'utf8');
  const totalWithIcon = saints.filter((s) => Boolean(s.icon)).length;
  console.log(
    `[sync-icons] Complete. Total saints: ${saints.length}, With icon: ${totalWithIcon} (Wikimedia API: ${resolvedFromApi}, Canonical Category Icon: ${resolvedFromFallback})`,
  );
}

main().catch((err) => {
  console.error('[sync-icons] Error:', err);
  process.exit(1);
});
