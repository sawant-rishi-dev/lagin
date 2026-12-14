export type WeddingMoodId =
  | 'darbar'
  | 'mahal'
  | 'rosewood'
  | 'kesari'
  | 'terracotta';

export interface WeddingMoodTheme {
  id: WeddingMoodId;
  label: string;
  shortLabel: string;
  tagline: string;
  musicLabel: string;
  blessingLine: string;
  events: string[];
  colors: {
    bg: string;
    bgAlt: string;
    surface: string;
    surfaceElev: string;
    primary: string;
    primaryDeep: string;
    secondary: string;
    accent: string;
    gold: string;
    goldSoft: string;
    text: string;
    textMuted: string;
    onPrimary: string;
    border: string;
    heroGlow: string;
  };
}

    export const WEDDING_MOODS: Record<WeddingMoodId, WeddingMoodTheme> = {
      darbar: {
        id: 'darbar',
        label: 'Royal Darbar',
        shortLabel: 'Darbar',
        tagline: 'Velvet maroon, sindoor warmth & heirloom gold',
        musicLabel: 'Flute & Santoor',
        blessingLine: 'With the blessings of our elders & loved ones',
        events: ['Roka', 'Haldi', 'Mehendi', 'Sangeet', 'Wedding Ceremony', 'Reception'],
        colors: {
          bg: '#FDF6EC',
          bgAlt: '#F8ECD9',
          surface: '#FFFBF4',
          surfaceElev: '#FFFDF9',
          primary: '#6B1426',
          primaryDeep: '#450A17',
          secondary: '#B8292F',
          accent: '#C9983E',
          gold: '#D4A84F',
          goldSoft: 'rgba(212, 168, 79, 0.22)',
          text: '#2B1115',
          textMuted: '#6A474B',
          onPrimary: '#FDF6EC',
          border: 'rgba(201, 152, 62, 0.38)',
          heroGlow:
        'radial-gradient(circle at 50% 42%, rgba(184, 41, 47, 0.22), rgba(107, 20, 38, 0.08) 48%, transparent 72%)',
        },
      },
        mahal: {
          id: 'mahal',
          label: 'Sheesh Mahal',
          shortLabel: 'Mahal',
          tagline: 'Emerald mirror-palace arches, ivory grace & rose gold',
          musicLabel: 'Acoustic Sitar & Strings',
          blessingLine: 'Two families, one radiant celebration',
          events: ['Welcome High Tea', 'Mehendi', 'Sangeet Night', 'Wedding Vows', 'Grand Banquet'],
          colors: {
            bg: '#F8F6EF',
            bgAlt: '#EEF2EC',
            surface: '#FCFBF7',
            surfaceElev: '#FFFFFF',
            primary: '#0F4C3A',
            primaryDeep: '#082E23',
            secondary: '#D8A29E',
            accent: '#C89B3C',
            gold: '#D4AA52',
            goldSoft: 'rgba(200, 155, 60, 0.22)',
            text: '#102A22',
            textMuted: '#4A665D',
            onPrimary: '#F8F6EF',
            border: 'rgba(200, 155, 60, 0.38)',
            heroGlow:
        'radial-gradient(circle at 50% 42%, rgba(15, 76, 58, 0.18), rgba(216, 162, 158, 0.14) 50%, transparent 72%)',
          },
        },
          rosewood: {
            id: 'rosewood',
            label: 'Rosewood Lace',
            shortLabel: 'Rosewood',
            tagline: 'Blush ivory, dusty rose, soft gold & garden sage',
            musicLabel: 'Violin & Soft Piano',
            blessingLine: 'We request the honour of your presence',
            events: ['Engagement Toast', 'Bridal Brunch', 'Haldi Garden', 'Ceremony', 'Evening Gala'],
            colors: {
              bg: '#FBF5F3',
              bgAlt: '#F3EAE7',
              surface: '#FFFCFB',
              surfaceElev: '#FFFFFF',
              primary: '#7D4E57',
              primaryDeep: '#563239',
              secondary: '#7B8F7C',
              accent: '#C7A26B',
              gold: '#D2AF78',
              goldSoft: 'rgba(199, 162, 107, 0.24)',
              text: '#2F2023',
              textMuted: '#6E585C',
              onPrimary: '#FFFDFC',
              border: 'rgba(199, 162, 107, 0.42)',
              heroGlow:
        'radial-gradient(circle at 50% 42%, rgba(181, 126, 134, 0.22), rgba(123, 143, 124, 0.12) 50%, transparent 72%)',
            },
          },
            kesari: {
              id: 'kesari',
              label: 'Midnight Kesari',
              shortLabel: 'Kesari',
              tagline: 'Royal midnight blue, marigold saffron & luminous gold',
              musicLabel: 'Dholak & Classical Chimes',
              blessingLine: 'A celebration of joy, laughter & forever',
              events: ['Dholki Evening', 'Haldi & Chooda', 'Sangeet', 'Morning Ceremony', 'Celebration Lunch'],
              colors: {
                bg: '#FAF8F3',
                bgAlt: '#EFECE3',
                surface: '#FFFFFF',
                surfaceElev: '#FFFFFF',
                primary: '#162C5B',
                primaryDeep: '#0D1B3B',
                secondary: '#E07A16',
                accent: '#D4A23E',
                gold: '#DFB04F',
                goldSoft: 'rgba(224, 122, 22, 0.16)',
                text: '#131D33',
                textMuted: '#4C5670',
                onPrimary: '#FAF8F3',
                border: 'rgba(212, 162, 62, 0.42)',
                heroGlow:
        'radial-gradient(circle at 50% 42%, rgba(224, 122, 22, 0.20), rgba(22, 44, 91, 0.12) 50%, transparent 72%)',
              },
            },
              terracotta: {
                id: 'terracotta',
                label: 'Terracotta & Jade',
                shortLabel: 'Terracotta',
                tagline: 'Warm ivory, muted terracotta, jade & timeless gold',
                musicLabel: 'Instrumental Fusion',
                blessingLine: 'Two hearts, two families, one beautiful beginning',
                events: ['Welcome Dinner', 'Mehendi', 'Sangeet & Dance', 'Wedding Vows', 'Reception'],
                colors: {
                  bg: '#FAF6EE',
                  bgAlt: '#EFE8DA',
                  surface: '#FFFDF8',
                  surfaceElev: '#FFFFFF',
                  primary: '#245B52',
                  primaryDeep: '#163B35',
                  secondary: '#B35C44',
                  accent: '#C99B42',
                  gold: '#D6AA53',
                  goldSoft: 'rgba(201, 155, 66, 0.22)',
                  text: '#1D2926',
                  textMuted: '#576662',
                  onPrimary: '#FAF6EE',
                  border: 'rgba(201, 155, 66, 0.4)',
                  heroGlow:
        'radial-gradient(circle at 50% 42%, rgba(36, 91, 82, 0.18), rgba(179, 92, 68, 0.14) 50%, transparent 72%)',
                },
              },
            };

export const MOOD_LIST: WeddingMoodTheme[] = [
  WEDDING_MOODS.darbar,
  WEDDING_MOODS.mahal,
  WEDDING_MOODS.rosewood,
  WEDDING_MOODS.kesari,
  WEDDING_MOODS.terracotta,
];

export interface LiveShowcaseSite {
  id: string;
  name: string;
  subtitle: string;
  url: string;
  tag: string;
  description: string;
}

export const LIVE_SHOWCASE_SITES: LiveShowcaseSite[] = [
  {
    id: 'live-1',
    name: 'Royal Darbar',
    subtitle: 'invitation-jet-omega.vercel.app',
    url: 'https://invitation-jet-omega.vercel.app/',
    tag: 'Royal Darbar',
    description: 'Velvet maroon grandeur, ceremonial storytelling, and timeless family blessings.',
  },
  {
    id: 'live-2',
    name: 'Sheesh Mahal',
    subtitle: 'invitation0.vercel.app',
    url: 'https://invitation0.vercel.app/',
    tag: 'Sheesh Mahal',
    description: 'Mirror-palace glow, graceful transitions, and effortless mobile invitation flow.',
  },
  {
    id: 'live-3',
    name: 'Rosewood Lace',
    subtitle: 'invitation-gules-tau.vercel.app',
    url: 'https://invitation-gules-tau.vercel.app/',
    tag: 'Rosewood Lace',
    description: 'Soft heirloom romance framed for intimate vows and joyful family celebrations.',
  },
];

export const TESTIMONIALS = [
  {
    couple: 'Aarav & Niharika',
    theme: 'Royal Darbar · Bogmalo, Vasco',
    date: 'February 2026',
    quote:
    'Our relatives flying into Dabolim and families across Vasco opened the Lagin invite and called just to say they had never seen a digital card feel this warm and royal.',
  },
  {
    couple: 'Farhan & Sana',
    theme: 'Sheesh Mahal · Chicalim, Vasco',
    date: 'January 2026',
    quote:
    'The emerald palace arches, gentle music toggle, and one-tap WhatsApp RSVP saved us weeks of coordination for our Zuari riverfront evening.',
  },
  {
    couple: 'Rohan & Elena',
    theme: 'Rosewood Lace · Velsao, South Goa',
    date: 'December 2025',
    quote:
    'We wanted something timeless that stored our whole celebration from sunset vows near Bogmalo to our reception — Lagin still brings a smile whenever we open it.',
  },
];
