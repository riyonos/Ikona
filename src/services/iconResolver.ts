import AsyncStorage from '@react-native-async-storage/async-storage';
import type { SaintCategory, SaintEntry } from '../data/types';

export const CATEGORY_DEFAULT_ICON: Record<SaintCategory, string> = {
  lord: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Christ_enthroned_and_the_three_hierarchs.tif/lossy-page1-960px-Christ_enthroned_and_the_three_hierarchs.tif.jpg',
  theotokos: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Mary_%26_Child_Icon_Sinai_13th_century.jpg/960px-Mary_%26_Child_Icon_Sinai_13th_century.jpg',
  baptist: 'https://upload.wikimedia.org/wikipedia/commons/c/c6/Nativity_john_baptist.jpg',
  angels: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Michael_Miracle_Icon_Sinai_12th_century.jpg/960px-Michael_Miracle_Icon_Sinai_12th_century.jpg',
  prophet: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Russian_-_Great_Deesis_with_Prophets_-_Walters_37625.jpg/960px-Russian_-_Great_Deesis_with_Prophets_-_Walters_37625.jpg',
  apostle: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/Byzantine_-_Saint_Thomas_-_Walters_4820863.jpg/960px-Byzantine_-_Saint_Thomas_-_Walters_4820863.jpg',
  hierarch: 'https://upload.wikimedia.org/wikipedia/commons/f/f7/Saint_Sava%2C_fresco_from_Mile%C5%A1eva.jpg',
  martyr: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Philip%2C_theodore_and_demetrius.jpg/960px-Philip%2C_theodore_and_demetrius.jpg',
  greatmartyr: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/St_Procopius_Icon_Sinai_13th_century.jpg/960px-St_Procopius_Icon_Sinai_13th_century.jpg',
  venerable: 'https://upload.wikimedia.org/wikipedia/commons/d/d8/Menologion_of_Basil_II_-_Anthony_the_Great_at_Paul_of_Thebes%27_body.jpg',
  unmercenary: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Byzantine_-_Saint_Panteleimon_-_Walters_4820864.jpg/960px-Byzantine_-_Saint_Panteleimon_-_Walters_4820864.jpg',
  equal: 'https://upload.wikimedia.org/wikipedia/commons/f/f7/Saint_Sava%2C_fresco_from_Mile%C5%A1eva.jpg',
  righteous: 'https://upload.wikimedia.org/wikipedia/commons/c/c4/Simeon_Nemanja_Decani_detalj1.jpg',
  women: 'https://upload.wikimedia.org/wikipedia/commons/8/89/Marina_Icon_with_Cross.jpg',
};

const ICON_CACHE_KEY = '@ikona/icon-cache/v1';
const memoryCache = new Map<string, string>();
let cacheHydrated = false;

async function ensureHydrated(): Promise<void> {
  if (cacheHydrated) return;
  cacheHydrated = true;
  try {
    const raw = await AsyncStorage.getItem(ICON_CACHE_KEY);
    if (raw) {
      const obj = JSON.parse(raw) as Record<string, string>;
      for (const [k, v] of Object.entries(obj)) memoryCache.set(k, v);
    }
  } catch {}
}

export async function resolveSaintIconUrl(saint: SaintEntry): Promise<string | null> {
  if (saint.icon) return saint.icon;
  await ensureHydrated();
  const cached = memoryCache.get(saint.id);
  if (cached) return cached;
  if (!saint.iconQuery) return null;

  try {
    const url =
      'https://commons.wikimedia.org/w/api.php' +
      `?action=query&generator=search&gsrsearch=${encodeURIComponent(`filetype:bitmap ${saint.iconQuery}`)}` +
      '&gsrnamespace=6&gsrlimit=2&prop=pageimages&piprop=thumbnail&pithumbsize=500&format=json&origin=*';
    const res = await fetch(url);
    if (!res.ok) return null;
    const data = (await res.json()) as {
      query?: { pages?: Record<string, { thumbnail?: { source?: string } }> };
    };
    const pages = data.query?.pages ? Object.values(data.query.pages) : [];
    for (const p of pages) {
      if (p.thumbnail?.source) {
        memoryCache.set(saint.id, p.thumbnail.source);
        AsyncStorage.setItem(ICON_CACHE_KEY, JSON.stringify(Object.fromEntries(memoryCache))).catch(() => {});
        return p.thumbnail.source;
      }
    }
  } catch {}
  return CATEGORY_DEFAULT_ICON[saint.category] ?? null;
}
