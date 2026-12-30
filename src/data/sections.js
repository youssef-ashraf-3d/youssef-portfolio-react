import identityPool from './identity.js';
import websitePool from './websites.js';
import cardPool from './cards.js';
import challengePool from './challenge.js';

// Evenly spread a pool down to a fixed number of cards, keeping the first and last.
// Copied from the published build so the same pieces land in the same order.
function spread(items, count) {
  if (items.length <= count) return items;
  const step = (items.length - 1) / (count - 1);
  return Array.from({ length: count }, (_, i) => items[Math.round(i * step)]);
}

const skipWebsites = new Set([
  "Derg Valley Ladies",
  "Ards Ladies",
  "Ballynahinch Hockey Club",
  "Ballysaggart GAA Club",
  "Clonakilty Hockey Club",
  "Cork Wanderers",
  "Dorsey Emmetts GFC",
  "Enniskillen Hockey Club",
  "Fermoy Hockey Club",
  "Kilgobinet GAA Club",
  "Kilkeel Hockey Club",
  "Larne Ladies",
  "Lissummon GFC",
  "Modeligo GAA Club",
  "Owls Ladies",
  "Portadown Men's",
  "Mystics",
  "An Port Mór GAA Club",
  "Ballyduff Lower GAA Club",
  "Belleek Laurence O'Tooles",
  "Brickey Rangers GAA",
  "Corrinshego Thomas Davis",
  "Culloville Blues GFC",
  "Gaultier GAA",
  "Newtown/Ballydurn GAA",
  "Old Parish GAA",
  "St Patrick's Carrickcruppen",
  "Abbeylara GAA",
  "Aghaloo O'Neills GAA",
  "Ballymore GAA",
  "Beragh Red Knights GAA",
  "Butlerstown GAA",
  "Carrickedmond GAA",
  "Derrytresk Fir an Chnoic GAA",
  "Drumquin Wolfe Tones GAA",
  "Grattan Óg GAA",
  "Kilrossanty GAA",
  "Legan Sarsfields",
  "Sean Connolly's GAA",
  "St Saviour's GAA",
  "Brocagh Emmetts GAA",
  "Eskra Emmetts GAA"
]);

const skipCards = new Set([
  "Fitzroy Doncaster",
  "Geelong 1st XI",
  "Penrith 1st Grade",
  "St George Round 9",
  "3-0 in Telford",
  "5-4 in Dumfries",
  "7-3 against Bristol",
  "75-66 at St Vincent's",
  "88-87",
  "nine in Telford",
  "shootout at Basingstoke",
  "win at Milton Keynes",
  "89-83 at Oaklands",
  "75-70 at Greenwich",
  "82-80 against Limerick Celtics"
]);

// The four design sections, in page order.
const sections = [
  {
    id: 'identity',
    n: '01',
    title: 'Identity design',
    line: 'Identity work for companies, property and construction.',
    items: [45,34,39,51,56,62].map((i) => identityPool[i]),
  },
  {
    id: 'web',
    n: '02',
    title: 'Website Design',
    line: 'Website pages, each in the colours of the organisation it was made for.',
    items: spread(websitePool.filter((x) => !skipWebsites.has(x.title)), 24),
  },
  {
    id: 'cards',
    n: '03',
    title: 'Cards & Print',
    line: 'Cards, posters and banners for schools and companies.',
    items: spread(cardPool.filter((x) => !skipCards.has(x.title)), 20),
  },
  {
    id: 'challenge',
    n: '04',
    title: '30-Day Challenge',
    line: 'Designs from my 30-day challenge, first day to last.',
    items: challengePool.filter((e) => e.img),
  },
];

export default sections;
