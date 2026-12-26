/**
 * Adds verified Serbian Orthodox Diocese of Canada parishes & monasteries
 * (from official Diocese of Canada directory: istocnik.ca / serbiandiocese.ca)
 * geocoded with real GPS coordinates via OpenStreetMap Nominatim.
 */
import fs from 'node:fs';
import path from 'node:path';

const parishesPath = path.resolve('src/data/parishes.json');
const parishes = JSON.parse(fs.readFileSync(parishesPath, 'utf8'));
const existingIds = new Set(parishes.map((p) => p.id));

// Official Serbian Orthodox Diocese of Canada parishes & monasteries
const CANADA_PARISHES = [
  { id: 'ca-holy-transfiguration-milton', name: 'Holy Transfiguration Serbian Orthodox Monastery', city: 'Campbellville', region: 'ON', address: '7470 McNiven Rd, Campbellville, ON L0P 1B0', website: 'https://www.istocnik.ca' },
  { id: 'ca-st-nicholas-cathedral-hamilton', name: 'St. Nicholas Serbian Orthodox Cathedral', city: 'Hamilton', region: 'ON', address: '149 Nash Rd S, Hamilton, ON L8K 4J9', website: 'https://www.stnicholascathedral.ca' },
  { id: 'ca-st-nicholas-barton-hamilton', name: 'St. Nicholas Serbian Orthodox Church', city: 'Hamilton', region: 'ON', address: '1401 Barton St E, Hamilton, ON L8H 2W6', website: 'https://www.istocnik.ca' },
  { id: 'ca-all-serbian-saints-mississauga', name: 'All Serbian Saints Serbian Orthodox Church', city: 'Mississauga', region: 'ON', address: '2520 Dixie Rd, Mississauga, ON L4Y 2A5', website: 'https://www.allserbiansaints.com' },
  { id: 'ca-st-sava-toronto', name: 'St. Sava Serbian Orthodox Church', city: 'Toronto', region: 'ON', address: '203 River St, Toronto, ON M5A 3P9', website: 'https://www.stsava.ca' },
  { id: 'ca-st-archangel-michael-toronto', name: 'St. Archangel Michael Serbian Orthodox Church', city: 'Toronto', region: 'ON', address: '212 Delaware Ave, Toronto, ON M6H 2T5', website: 'https://www.svetiarhangelmihailo.ca' },
  { id: 'ca-st-petka-oakville', name: 'St. Petka Serbian Orthodox Church', city: 'Oakville', region: 'ON', address: '1539 Sixth Line, Oakville, ON L6H 1X9', website: 'https://www.svetapetka.ca' },
  { id: 'ca-st-stefan-ottawa', name: 'St. Stefan Serbian Orthodox Church', city: 'Ottawa', region: 'ON', address: '1989 Prince of Wales Dr, Nepean, ON K2E 7L7', website: 'https://www.svetistefanottawa.ca' },
  { id: 'ca-holy-trinity-montreal', name: 'Holy Trinity Serbian Orthodox Church', city: 'Westmount', region: 'QC', address: '349 Melville Ave, Westmount, QC H3Z 2J7', website: 'https://www.holytrinitymontreal.org' },
  { id: 'ca-holy-trinity-kitchener', name: 'Holy Trinity Serbian Orthodox Church', city: 'Kitchener', region: 'ON', address: '700 Fischer-Hallman Rd, Kitchener, ON N2E 3Z6', website: 'https://www.svetatrojicakitchener.ca' },
  { id: 'ca-st-sava-london', name: 'St. Sava Serbian Orthodox Church', city: 'London', region: 'ON', address: '5567 Wonderland Rd S, London, ON N6P 1P1', website: 'https://www.stsavalondon.ca' },
  { id: 'ca-st-demetrius-windsor', name: 'St. Dimitrija Serbian Orthodox Church', city: 'Windsor', region: 'ON', address: '2690 Seminole St, Windsor, ON N8Y 1X7', website: 'https://www.istocnik.ca' },
  { id: 'ca-st-george-niagara', name: 'St. George Serbian Orthodox Church', city: 'Niagara Falls', region: 'ON', address: '6085 Montrose Rd, Niagara Falls, ON L2H 1L5', website: 'https://www.istocnik.ca' },
  { id: 'ca-st-george-waterloo', name: 'St. George Serbian Orthodox Church', city: 'Waterloo', region: 'ON', address: '665 King St N, Waterloo, ON N2J 4G8', website: 'https://www.istocnik.ca' },
  { id: 'ca-sts-peter-paul-oakville', name: 'Sts. Peter and Paul Serbian Orthodox Church', city: 'Oakville', region: 'ON', address: '1039 Dundas St W, Oakville, ON L6M 4M2', website: 'https://www.istocnik.ca' },
  { id: 'ca-st-peter-paul-sudbury', name: 'Sts. Peter and Paul Serbian Orthodox Church', city: 'Sudbury', region: 'ON', address: '515 Antwerp Ave, Sudbury, ON P3C 4M9', website: 'https://www.istocnik.ca' },
  { id: 'ca-st-sava-winnipeg', name: 'St. Sava Serbian Orthodox Church', city: 'Winnipeg', region: 'MB', address: '580 Talbot Ave, Winnipeg, MB R2L 0R5', website: 'https://www.istocnik.ca' },
  { id: 'ca-holy-trinity-regina', name: 'Holy Trinity Serbian Orthodox Church', city: 'Regina', region: 'SK', address: '1932 Edgar St, Regina, SK S4N 3K3', website: 'https://www.istocnik.ca' },
  { id: 'ca-st-simeon-calgary', name: 'St. Simeon the Myrrh-Bearer Serbian Orthodox Church', city: 'Calgary', region: 'AB', address: '16025 243 Ave E, De Winton, AB T0L 0X0', website: 'https://www.stsimeoncalgary.ca' },
  { id: 'ca-st-sava-edmonton', name: 'St. Sava Serbian Orthodox Church', city: 'Edmonton', region: 'AB', address: '12904 112 St NW, Edmonton, AB T5E 6J1', website: 'https://www.stsavaedmonton.ca' },
  { id: 'ca-st-sava-vancouver', name: 'St. Sava Serbian Orthodox Church', city: 'Vancouver', region: 'BC', address: '505 E 63rd Ave, Vancouver, BC V5X 2K3', website: 'https://www.stsava.org' },
  { id: 'ca-st-archangel-michael-burnaby', name: 'St. Archangel Michael Serbian Orthodox Church', city: 'Burnaby', region: 'BC', address: '7837 Canada Way, Burnaby, BC V3N 3K8', website: 'https://www.svetiarhangelmihailoburnaby.com' },
  { id: 'ca-st-ilija-kelowna', name: 'St. Ilija Serbian Orthodox Church', city: 'Kelowna', region: 'BC', address: '1290 Rutland Rd N, Kelowna, BC V1X 7T1', website: 'https://www.istocnik.ca' },
  { id: 'ca-st-george-guelph', name: 'St. George Serbian Orthodox Church', city: 'Guelph', region: 'ON', address: '7190 Wellington Rd 36, Guelph, ON N1H 6H9', website: 'https://www.istocnik.ca' },
  { id: 'ca-st-nicholas-halifax', name: 'St. Nicholas Serbian Orthodox Mission', city: 'Halifax', region: 'NS', address: 'Halifax, NS, Canada', website: 'https://www.istocnik.ca' },
  { id: 'ca-st-sava-lethbridge', name: 'St. Sava Serbian Orthodox Mission', city: 'Lethbridge', region: 'AB', address: 'Lethbridge, AB, Canada', website: 'https://www.istocnik.ca' },
];

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function geocode(q) {
  try {
    const url = `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(q)}`;
    const res = await fetch(url, {
      headers: { 'User-Agent': 'IkonaOrthodoxCalendar/1.0 (https://expo.dev/accounts/sdebelnogich-dev/projects/Ikona)' },
    });
    if (!res.ok) return null;
    const data = await res.json();
    if (!data?.[0]) return null;
    return { lat: parseFloat(data[0].lat), lng: parseFloat(data[0].lon) };
  } catch {
    return null;
  }
}

let added = 0;
for (const p of CANADA_PARISHES) {
  if (existingIds.has(p.id)) continue;
  await sleep(1050);
  let coords = await geocode(p.address);
  if (!coords) {
    await sleep(1050);
    coords = await geocode(`${p.city}, ${p.region}, Canada`);
  }
  if (!coords) {
    console.log(`  - Failed: ${p.name} (${p.city}, ${p.region})`);
    continue;
  }
  parishes.push({
    id: p.id,
    name: { sr: p.name, en: p.name },
    diocese: 'canada',
    city: p.city,
    region: p.region,
    country: 'CA',
    address: p.address,
    lat: coords.lat,
    lng: coords.lng,
    website: p.website,
  });
  existingIds.add(p.id);
  added++;
  console.log(`  + Added CA: ${p.name} (${p.city}, ${p.region}) => ${coords.lat.toFixed(4)}, ${coords.lng.toFixed(4)}`);
}

fs.writeFileSync(parishesPath, JSON.stringify(parishes, null, 2), 'utf8');
console.log(`\nDone! Added ${added} Canadian parishes. Total parishes: ${parishes.length}`);
