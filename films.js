const SHOW_EMPTY_SLOTS = false;

const CATEGORIES = [
  { id: 'documentary', name: 'Documentary films', clip: 'c/glass.mp4', still: 'i/glass.jpg' },
  { id: 'commercials', name: 'Commercials & TVCs', clip: 'c/murshid.mp4', still: 'i/murshid.jpg' },
  { id: 'social', name: 'Social media content', clip: 'c/invictus-study.mp4', still: 'i/invictus-study.jpg' },
  { id: 'corporate', name: 'Corporate & branded films', clip: 'c/pfi-dream.mp4', still: 'i/pfi-dream.jpg' },
  { id: 'narrative', name: 'Creative & narrative films', still: 'i/board-1.jpg', count: '1 storyboard' }
];

const FILMS = [
  {
    id: 'glass', cat: 'documentary', kind: 'Documentary film',
    title: 'The Art of Glass', client: 'Hand Made Palestine', year: '2026', role: 'Director, screenwriter and scriptwriter',
    desc: 'Thirty-five years at the furnace. A Hebron glassblower on the craft he learned from his father, makes from discarded bottles, and still dreams about at night.',
    result: 'Now playing for customers abroad, including at the Atelier Faros store in Porto.',
    ratio: '16:9', length: '4:39', still: 'i/glass.jpg', clip: 'c/glass.mp4', src: 'v/glass.mp4'
  },
  {
    id: 'wood', cat: 'documentary', kind: 'Documentary film',
    title: 'Bethlehem Wood', client: 'Hand Made Palestine', year: '2026', role: 'Director, screenwriter and scriptwriter',
    desc: 'Olive wood, one family, two generations. A father and son keep their workshop going while war cuts off the wood, and the visitors who buy it.',
    result: 'Now playing for customers abroad, including at the Atelier Faros store in Porto.',
    ratio: '16:9', length: '5:14', still: 'i/wood.jpg', clip: 'c/wood.mp4', src: 'v/wood.mp4'
  },
  {
    id: 'tatreez', cat: 'documentary', kind: 'Documentary film',
    title: 'Palestinian Women & Tatreez', client: 'Hand Made Palestine', year: '', role: 'Director, screenwriter and scriptwriter',
    desc: 'Palestinian women and the embroidery they keep alive.',
    ratio: '16:9', length: '', still: 'i/bts-tatreez.jpg', clip: '', src: ''
  },
  {
    id: 'aib-dream', cat: 'commercials', kind: 'TV commercial',
    title: '90 Thousand Dreams', ar: '90 ألف حلم', client: 'Arab Islamic Bank (AIB)', year: '2026', role: 'Director, screenwriter and scriptwriter',
    desc: 'One exam, one message, one family holding its breath. Ninety thousand is only a number until you follow a single student through it.',
    ratio: '16:9', length: '1:06', still: 'i/aib-dream.jpg', clip: 'c/aib-dream.mp4', src: 'v/aib-dream.mp4'
  },
  {
    id: 'murshid', cat: 'commercials', kind: 'Commercial',
    title: 'The Guide', ar: 'المرشد', client: 'Al-Murshid', year: '2026', role: 'Director, screenwriter and scriptwriter',
    desc: 'An app, cast as a person. Lost, stuck with a broken phone or a flat tyre, people in the street meet a man in black who always knows the way.',
    result: 'The launch videos reached 383K people with the first and 132K+ with the second.',
    ratio: '16:9', length: '0:43', still: 'i/murshid.jpg', clip: 'c/murshid.mp4', src: 'v/murshid.mp4'
  },
  {
    id: 'aib-good', cat: 'commercials', kind: 'TV commercial',
    title: 'Good Starts with You', ar: 'الخير يبدأ منك', client: 'Arab Islamic Bank (AIB)', year: '', role: 'Director, screenwriter and scriptwriter',
    desc: '',
    ratio: '16:9', length: '', still: '', clip: '', src: ''
  },
  {
    id: 'invictus-study', cat: 'social', kind: 'Social film',
    title: 'A Study Day in Invictus', client: 'Invictus Café', year: '2025', role: 'Director, screenwriter and scriptwriter',
    desc: 'One student, one table, one long drink. A working day told through hands, keys and ice.',
    ratio: '9:16', length: '0:29', still: 'i/invictus-study.jpg', clip: 'c/invictus-study.mp4', src: 'v/invictus-study.mp4'
  },
  {
    id: 'invictus-place', cat: 'social', kind: 'Social film',
    title: 'We Are Invictus', client: 'Invictus Café', year: '2025', role: 'Director, screenwriter and scriptwriter',
    desc: 'The café after dark, introduced as a group of friends.',
    ratio: '9:16', length: '0:25', still: 'i/invictus-place.jpg', clip: 'c/invictus-place.mp4', src: 'v/invictus-place.mp4'
  },
  {
    id: 'shawarma', cat: 'social', kind: 'Social film',
    title: 'Shawarma Abu Adam', client: 'Shawarma Abu Adam', year: '', role: 'Director, screenwriter and scriptwriter', desc: '',
    ratio: '9:16', length: '', still: '', clip: '', src: ''
  },
  {
    id: 'pizza', cat: 'social', kind: 'Social film',
    title: 'Pizza Venice / World of Wraps', client: 'Pizza Venice / World of Wraps', year: '', role: 'Director, screenwriter and scriptwriter', desc: '',
    ratio: '9:16', length: '', still: '', clip: '', src: ''
  },
  {
    id: 'pfi-dream', cat: 'corporate', kind: 'Campaign film',
    title: 'I Dreamed of My Own Company', ar: 'كان حلمي يكون عندي شركتي', client: 'Palestinian Federation of Industries', year: '2026', role: 'Director, screenwriter and scriptwriter',
    desc: 'A van driver pictures the company he wants to run. Then the ride ends, and so does the daydream: how do you pay for it?',
    ratio: '16:9', length: '0:45', still: 'i/pfi-dream.jpg', clip: 'c/pfi-dream.mp4', src: 'v/pfi-dream.mp4'
  },
  {
    id: 'pfi-boss', cat: 'corporate', kind: 'Campaign film',
    title: 'Malik, the Worried Owner', ar: 'معلم مالك مهموم', client: 'Palestinian Federation of Industries', year: '2026', role: 'Director, screenwriter and scriptwriter',
    desc: 'New machines, more staff, more room. Everything Malik wants, argued across one desk.',
    ratio: '9:16', length: '0:51', still: 'i/pfi-boss.jpg', clip: 'c/pfi-boss.mp4', src: 'v/pfi-boss.mp4'
  }
];

const CLIENTS = [
  { name: 'Arab Islamic Bank', logo: 'logos/aib.png', size: 56, film: 'aib-dream' },
  { name: 'Birzeit University', logo: 'logos/birzeit.png', size: 81, film: '' },
  { name: 'UNDP', logo: 'logos/undp.png', size: 30, film: '' },
  { name: 'Palestinian Federation of Industries', logo: 'logos/pfi.png', size: 83, film: 'pfi-dream' },
  { name: 'HONOR', logo: 'logos/honor.png', size: 83, film: '' },
  { name: 'In’ash Al-Usra Association', logo: 'logos/inash.png', size: 53, film: '' },
  { name: 'Jaffa Surgical Specialized Hospital', logo: 'logos/jssh.png', size: 83, film: '' },
  { name: 'Hand Made Palestine', logo: 'logos/handmade.png', size: 45, film: 'glass' },
  { name: 'Atelier Faros', logo: 'logos/faros.png', size: 52, film: '' },
  { name: 'Al-Murshid', logo: 'logos/murshid.png', size: 49, film: 'murshid' },
  { name: 'Thawq Sweets', logo: 'logos/thawq.png', size: 54, film: '' },
  { name: 'Al Mashreq Insurance', logo: 'logos/mashreq.png', size: 61, film: '' },
  { name: 'Basma Maqdisiya', logo: 'logos/basma.png', size: 61, film: '' },
  { name: 'King Clean', logo: 'logos/kingclean.png', size: 42, film: '' },
  { name: 'VR Zone', logo: 'logos/vrzone.png', size: 52, film: '' },
  { name: 'Dalia Association', logo: 'logos/dalia.png', size: 29, film: '' },
  { name: 'Invictus', logo: 'logos/invictus.png', size: 41, film: 'invictus-study' },
  { name: 'Blessed Land Honey', logo: 'logos/honey.png', size: 83, film: '' },
  { name: 'World of Wraps', logo: 'logos/wraps.png', size: 69, film: '' },
  { name: 'B1 Burgers', logo: 'logos/b1.png', size: 83, film: '' },
  { name: 'Brikn', logo: 'logos/brikn.png', size: 78, film: '' },
  { name: 'Beyond Pink', logo: 'logos/beyondpink.png', size: 69, film: '' },
  { name: 'Naseej Jerusalem Auction', logo: 'logos/naseej.png', size: 50, film: '' },
  { name: 'Abu Sameer', logo: 'logos/abusameer.png', size: 43, film: '' },
  { name: 'Pal MedService', logo: 'logos/palmed.png', size: 63, film: '' },
  { name: 'Frezyderm', logo: 'logos/frezyderm.png', size: 83, film: '' },
  { name: 'Global Shapers Community Ramallah', logo: 'logos/shapers.png', size: 56, film: '' }
];

const REEL = {
  id: 'reel', kind: 'Showreel', title: 'Showreel', client: '', year: '2026', role: 'Director, screenwriter and scriptwriter',
  desc: 'Moments from the films on this page. Silent.', ratio: '2.39:1', length: '0:30',
  still: 'i/hero.jpg', src: 'v/reel.mp4?v=2'
};

const ON_SCREEN = {
  wide: [[0, "glass"], [2.13, "pfi-dream"], [4.33, "glass"], [6.63, "murshid"], [8.33, "wood"], [9.67, "pfi-dream"], [11.57, "aib-dream"], [13.4, "glass"], [15.6, "invictus-study"], [17.27, "wood"], [18.8, "pfi-dream"], [20.6, "wood"], [22.63, "aib-dream"], [24.87, "glass"], [27.17, "murshid"]],
  tall: [[0, "glass"], [2.1, "invictus-study"], [4.1, "pfi-boss"], [6.5, "invictus-place"], [8.1, "invictus-study"], [10.2, "wood"], [11.5, "pfi-boss"], [13.6, "glass"], [15.7, "invictus-place"], [16.6, "invictus-study"]]
};
