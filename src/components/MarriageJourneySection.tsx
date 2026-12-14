import React, { useState } from 'react';
import { Heart, Music, Sparkles, Camera, Sun, Flame, FileSignature } from 'lucide-react';
import { MandalaDivider } from './HeritageMotifs';
import { WeddingBookBackdrop } from './WeddingBookBackdrop';

type CelebrationVibeKey = 'court' | 'royal' | 'intimate' | 'destination';

interface JourneyChapter {
  chapter: string;
  title: string;
  memory: string;
  keepsake: string;
  icon: typeof Heart;
  tint: string;
}

const VIBE_STRIPS: {
  key: CelebrationVibeKey;
  label: string;
  subtitle: string;
}[] = [
  {
    key: 'court',
    label: 'Court Marriage & Celebration',
    subtitle: 'First Signature · Haldi Morning · Sunset Vows',
  },
  {
    key: 'royal',
    label: 'The Bogmalo Seafront',
    subtitle: 'Ocean breeze · Candlelit courtyards · Grand Vows',
  },
  {
    key: 'intimate',
    label: 'The Chicalim Riverfront',
    subtitle: 'Zuari bay dusk · Acoustic strings · Heritage palms',
  },
  {
    key: 'destination',
    label: 'The Velsao & Dabolim Weekend',
    subtitle: 'Arrival at Dabolim · Poolside Carnival · Starry Banquet',
  },
];

const VIBE_JOURNEYS: Record<CelebrationVibeKey, JourneyChapter[]> = {
  court: [
    {
      chapter: 'Chapter I · The Legal Promise',
      title: 'Court Marriage & First Signature',
      memory:
        'Stepping into the registrar’s office in Vasco hand in hand, signing side by side with golden ink, exchanging rings, and celebrating with closest witnesses.',
      keepsake: 'Preserves your court marriage date, signatures & rings story',
      icon: FileSignature,
      tint: 'linear-gradient(145deg, rgba(184, 41, 47, 0.12), rgba(212, 168, 79, 0.16))',
    },
    {
      chapter: 'Chapter II · Family Blessings',
      title: 'Sweets, Chai & Warm Embraces',
      memory:
        'Bringing home the marriage certificate to parents’ tearful smiles, boxes of Goan sweets, and quiet family blessings around the living room.',
      keepsake: 'Stores family wishes & first-day photos',
      icon: Heart,
      tint: 'linear-gradient(145deg, rgba(212, 168, 79, 0.16), rgba(216, 162, 158, 0.14))',
    },
    {
      chapter: 'Chapter III · Golden Morning',
      title: 'Haldi & Marigold Laughter',
      memory:
        'Sunbeams over the courtyard, brass bowl of golden haldi, marigold garlands swaying, and cousins filling the morning with music.',
      keepsake: 'Captures Haldi timings & dress colour cues',
      icon: Sun,
      tint: 'linear-gradient(145deg, rgba(245, 196, 66, 0.22), rgba(212, 168, 79, 0.08))',
    },
    {
      chapter: 'Chapter IV · Twilight Music',
      title: 'Mehendi & Sangeet Evening',
      memory:
        'Jasmine gajras, intricate henna patterns, acoustic strings, and an intimate dance floor under warm coastal fairy lights.',
      keepsake: 'Pairs your favourite wedding playlist',
      icon: Music,
      tint: 'linear-gradient(145deg, rgba(46, 111, 94, 0.14), rgba(212, 168, 79, 0.12))',
    },
    {
      chapter: 'Chapter V · By the Sea',
      title: 'The Wedding Ceremony & Banquet',
      memory:
        'Walking beneath a floral canopy by Bogmalo or Velsao at sunset, speaking vows aloud before everyone you love.',
      keepsake: 'Unifies ceremony & reception in one link',
      icon: Flame,
      tint: 'linear-gradient(145deg, rgba(107, 20, 38, 0.14), rgba(212, 168, 79, 0.16))',
    },
    {
      chapter: 'Chapter VI · Forever Keepsake',
      title: 'From First Signature to Forever',
      memory:
        'Every step — from your court marriage morning to your coastal reception — preserved inside one heirloom page you can revisit anytime.',
      keepsake: 'Your complete marriage book kept forever',
      icon: Camera,
      tint: 'linear-gradient(145deg, rgba(212, 168, 79, 0.2), rgba(216, 162, 158, 0.14))',
    },
  ],
  royal: [
    {
      chapter: 'Chapter I · The First Signature',
      title: 'Court Marriage & Family Blessings',
      memory:
        'From signing the register together to warm masala chai and elders’ tearful embraces — the moment two worlds became one.',
      keepsake: 'Preserves your proposal, court vows & family notes',
      icon: FileSignature,
      tint: 'linear-gradient(145deg, rgba(212, 168, 79, 0.16), rgba(184, 41, 47, 0.08))',
    },
    {
      chapter: 'Chapter II · Golden Morning',
      title: 'Haldi, Petals & Laughter',
      memory:
        'Marigolds drifting through the courtyard, playful teasing from cousins, and warm morning melodies filling the air.',
      keepsake: 'Stores morning festivities & dress codes',
      icon: Sun,
      tint: 'linear-gradient(145deg, rgba(245, 196, 66, 0.22), rgba(212, 168, 79, 0.08))',
    },
    {
      chapter: 'Chapter III · Quiet Magic',
      title: 'Henna, Jasmine & Secrets',
      memory:
        'The scent of fresh henna and rosewater, searching for hidden initials, and late-night songs with your closest people.',
      keepsake: 'Saves guest wishes & intimate stories',
      icon: Sparkles,
      tint: 'linear-gradient(145deg, rgba(46, 111, 94, 0.16), rgba(212, 168, 79, 0.1))',
    },
    {
      chapter: 'Chapter IV · Dancing Under Lights',
      title: 'Sangeet & Velvet Nights',
      memory:
        'Rehearsals that turned into inside jokes, parents’ surprise dance, shimmering silks, and applause past midnight.',
      keepsake: 'Pairs your favourite wedding soundtrack',
      icon: Music,
      tint: 'linear-gradient(145deg, rgba(184, 41, 47, 0.14), rgba(212, 168, 79, 0.14))',
    },
    {
      chapter: 'Chapter V · The Sacred Hour',
      title: 'Candlelit Entrance & Vows',
      memory:
        'That quiet hush as you walk toward each other, teary-eyed smiles, and a promise made for a lifetime.',
      keepsake: 'Honours every ceremony in serene detail',
      icon: Flame,
      tint: 'linear-gradient(145deg, rgba(107, 20, 38, 0.14), rgba(212, 168, 79, 0.18))',
    },
    {
      chapter: 'Chapter VI · Forever Keepsake',
      title: 'Memories You Can Revisit',
      memory:
        'Years from now, open your Lagin link together and feel the warmth, music, and magic of your wedding day again.',
      keepsake: 'A timeless heirloom of your marriage journey',
      icon: Camera,
      tint: 'linear-gradient(145deg, rgba(212, 168, 79, 0.2), rgba(216, 162, 158, 0.16))',
    },
  ],
  intimate: [
    {
      chapter: 'Chapter I · Just Us Two',
      title: 'Court Marriage & Toast',
      memory:
        'Simple attire, ink on paper, clinking glasses at dusk, and sharing the news with the people who mean the world.',
      keepsake: 'Captures how your official journey began',
      icon: FileSignature,
      tint: 'linear-gradient(145deg, rgba(181, 126, 134, 0.18), rgba(212, 168, 79, 0.12))',
    },
    {
      chapter: 'Chapter II · Sun-Drenched Brunch',
      title: 'Zuari Garden Table & Strings',
      memory:
        'Linen tables beneath swaying Chicalim palms, soft violin notes, and unhurried conversations over artisanal chai and sweets.',
      keepsake: 'Shares venue pin & brunch timing effortlessly',
      icon: Sun,
      tint: 'linear-gradient(145deg, rgba(123, 143, 124, 0.16), rgba(212, 168, 79, 0.12))',
    },
    {
      chapter: 'Chapter III · Handwritten Grace',
      title: 'Letters & Family Blessings',
      memory:
        'Heartfelt speeches from siblings and friends gathered in one quiet digital keepsake before the ceremony begins.',
      keepsake: 'Collects warm wishes from every guest',
      icon: Sparkles,
      tint: 'linear-gradient(145deg, rgba(199, 162, 107, 0.18), rgba(181, 126, 134, 0.1))',
    },
    {
      chapter: 'Chapter IV · Golden Hour',
      title: 'Sunset Vows Under Fairy Lights',
      memory:
        'Exchanging vows as the sky turns amber and rose, surrounded only by your dearest faces and glowing lanterns.',
      keepsake: 'Framing your ceremony with serene elegance',
      icon: Flame,
      tint: 'linear-gradient(145deg, rgba(125, 78, 87, 0.16), rgba(212, 168, 79, 0.16))',
    },
    {
      chapter: 'Chapter V · Midnight Slow Dance',
      title: 'Dinner & First Dance',
      memory:
        'Candlelight shimmering on crystal, your song playing softly, and laughter echoing into a quiet starry night.',
      keepsake: 'Includes live RSVP & song requests',
      icon: Music,
      tint: 'linear-gradient(145deg, rgba(123, 143, 124, 0.16), rgba(181, 126, 134, 0.14))',
    },
    {
      chapter: 'Chapter VI · Forever Keepsake',
      title: 'A Story Kept Close',
      memory:
        'Open your Lagin keepsake every anniversary to relive the words, music, and quiet romance of your day.',
      keepsake: 'Your intimate celebration, preserved forever',
      icon: Camera,
      tint: 'linear-gradient(145deg, rgba(212, 168, 79, 0.18), rgba(181, 126, 134, 0.14))',
    },
  ],
  destination: [
    {
      chapter: 'Chapter I · Welcome Arrival',
      title: 'Dabolim Arrival & Court Toast',
      memory:
        'Just ten minutes from Dabolim Airport — cool kokum & rose sherbet on arrival, celebrating your union beneath swaying Vasco palms.',
      keepsake: 'Organizes Dabolim travel info & itinerary',
      icon: Heart,
      tint: 'linear-gradient(145deg, rgba(22, 44, 91, 0.14), rgba(224, 122, 22, 0.14))',
    },
    {
      chapter: 'Chapter II · Afternoon Joy',
      title: 'Bogmalo Bay Haldi & Carnival',
      memory:
        'Bright parasols overlooking Bogmalo cove, flower showers, live melodies by the sea, and candid laughter across three generations.',
      keepsake: 'Highlights moodboards & coastal attire cues',
      icon: Sun,
      tint: 'linear-gradient(145deg, rgba(224, 122, 22, 0.18), rgba(212, 168, 79, 0.1))',
    },
    {
      chapter: 'Chapter III · Mirror-Palace Dusk',
      title: 'Zuari Sunset Cocktail Soirée',
      memory:
        'Golden light reflecting across the Zuari riverfront in Chicalim, clinking glasses, and an evening dressed in coastal glamour.',
      keepsake: 'Matches your evening glamour theme',
      icon: Sparkles,
      tint: 'linear-gradient(145deg, rgba(212, 168, 79, 0.18), rgba(22, 44, 91, 0.1))',
    },
    {
      chapter: 'Chapter IV · Rhythm & Celebration',
      title: 'Baina & Sada Musical Night',
      memory:
        'Choreographed family medleys, roaring cheers under coastal skies, confetti in the air, and nobody leaving the dance floor.',
      keepsake: 'Stores event map & live countdown',
      icon: Music,
      tint: 'linear-gradient(145deg, rgba(22, 44, 91, 0.15), rgba(212, 168, 79, 0.16))',
    },
    {
      chapter: 'Chapter V · By the Palms',
      title: 'Velsao Ceremony & Starlit Banquet',
      memory:
        'A breathtaking floral arch along Velsao sands, sacred vows with ocean waves nearby, and a grand Goan feast beneath the stars.',
      keepsake: 'Unifies every Vasco venue in one link',
      icon: Flame,
      tint: 'linear-gradient(145deg, rgba(224, 122, 22, 0.18), rgba(22, 44, 91, 0.14))',
    },
    {
      chapter: 'Chapter VI · Forever Keepsake',
      title: 'Three Days Remembered Forever',
      memory:
        'Every destination detail, memory, and heartfelt wish remains timelessly yours long after the final farewell.',
      keepsake: 'Your weekend of love, archived gracefully',
      icon: Camera,
      tint: 'linear-gradient(145deg, rgba(212, 168, 79, 0.2), rgba(22, 44, 91, 0.1))',
    },
  ],
};

export const MarriageJourneySection: React.FC = () => {
  const [selectedVibe, setSelectedVibe] = useState<CelebrationVibeKey>('court');
  const chapters = VIBE_JOURNEYS[selectedVibe];

  return (
    <section
      id="journey"
      className="section-pad joyful-warm-bg"
      style={{ position: 'relative', overflow: 'hidden' }}
    >
      {/* Full-Page 1 Painted Backdrop: Court Marriage */}
      <WeddingBookBackdrop page="court" />

      <div className="container-lagin" style={{ position: 'relative', zIndex: 1 }}>
        <div className="reveal is-visible" style={{ textAlign: 'center', maxWidth: 740, margin: '0 auto 34px' }}>
          <div className="couple-gold-rule" style={{ fontSize: '0.95rem', marginBottom: 10 }}>
            ✦
          </div>
          <br />
          <span
            style={{
              fontSize: '0.78rem',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: 'var(--accent)',
              fontWeight: 700,
            }}
          >
            Your Love Story · Chapter by Chapter
          </span>
          <h2
            className="font-display"
            style={{
              margin: '10px 0 12px',
              fontSize: 'clamp(2.2rem, 4.6vw, 3.3rem)',
              fontWeight: 700,
              color: 'var(--primary)',
              lineHeight: 1.08,
            }}
          >
            The Journey of Your Marriage, Stored Forever
          </h2>
          <p
            className="font-serif-body"
            style={{ margin: 0, color: 'var(--text-muted)', fontSize: '1.03rem', lineHeight: 1.7 }}
          >
            From your court marriage signature and Haldi mornings to sunset vows in Vasco — a living memory book you can open for decades.
          </p>
        </div>

        {/* 4 Celebration Vibe Selectors (Balanced 2x2 / 4-across Grid) */}
        <div
          className="reveal is-visible vibe-strips-grid"
          style={{
            marginBottom: 34,
          }}
        >
          {VIBE_STRIPS.map((strip) => {
            const active = selectedVibe === strip.key;
            return (
              <button
                key={strip.key}
                type="button"
                onClick={() => setSelectedVibe(strip.key)}
                style={{
                  textAlign: 'left',
                  padding: '18px 20px',
                  borderRadius: 18,
                  border: active ? '1.5px solid var(--gold)' : '1px solid var(--border)',
                  background: active
                    ? 'linear-gradient(145deg, var(--primary) 0%, var(--primary-deep) 100%)'
                    : 'color-mix(in srgb, var(--surface) 88%, transparent)',
                  backdropFilter: 'blur(8px)',
                  color: active ? 'var(--on-primary)' : 'var(--text)',
                  cursor: 'pointer',
                  boxShadow: active ? '0 14px 32px -12px rgba(107, 20, 38, 0.45)' : 'none',
                  transition: 'all 0.25s ease',
                }}
              >
                <div
                  className="font-display"
                  style={{
                    fontSize: '1.3rem',
                    fontWeight: 700,
                    color: active ? '#F5DA97' : 'var(--primary)',
                    marginBottom: 5,
                  }}
                >
                  {strip.label}
                </div>
                <div style={{ fontSize: '0.79rem', opacity: active ? 0.9 : 0.78 }}>
                  {strip.subtitle}
                </div>
              </button>
            );
          })}
        </div>

        {/* 6 Romantic Chapters */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
            gap: 22,
          }}
        >
          {chapters.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={`${selectedVibe}-${item.title}`}
                className="heirloom-card reveal is-visible"
                style={{
                  padding: '26px 24px',
                  background: `${item.tint}, color-mix(in srgb, var(--surface) 86%, transparent)`,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: 14,
                }}
              >
                <div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: 12,
                    }}
                  >
                    <span
                      style={{
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        letterSpacing: '0.09em',
                        textTransform: 'uppercase',
                        color: 'var(--secondary)',
                      }}
                    >
                      {item.chapter}
                    </span>
                    <span
                      style={{
                        width: 38,
                        height: 38,
                        borderRadius: 12,
                        background: 'var(--surface)',
                        border: '1px solid var(--border)',
                        color: 'var(--primary)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Icon size={18} />
                    </span>
                  </div>

                  <h3
                    className="font-display"
                    style={{
                      margin: '0 0 8px',
                      fontSize: '1.6rem',
                      fontWeight: 700,
                      color: 'var(--primary)',
                    }}
                  >
                    {item.title}
                  </h3>
                  <p
                    className="font-serif-body"
                    style={{
                      margin: 0,
                      fontSize: '0.92rem',
                      lineHeight: 1.65,
                      color: 'var(--text)',
                    }}
                  >
                    {item.memory}
                  </p>
                </div>

                <div
                  style={{
                    paddingTop: 12,
                    borderTop: '1px solid var(--border)',
                    fontSize: '0.76rem',
                    fontWeight: 600,
                    color: 'var(--primary)',
                  }}
                >
                  ✦ {item.keepsake}
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ marginTop: 60 }}>
          <MandalaDivider variant="mandala" />
        </div>
      </div>

      <style>{`
        .vibe-strips-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 14px;
        }
        @media (min-width: 600px) {
          .vibe-strips-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (min-width: 1024px) {
          .vibe-strips-grid {
            grid-template-columns: repeat(4, 1fr);
          }
        }
      `}</style>
    </section>
  );
};
