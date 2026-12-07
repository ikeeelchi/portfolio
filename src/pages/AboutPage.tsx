import { MEDIA_ASSETS, type PageRoute } from '../types';

interface AboutPageProps {
  onNavigate: (page: PageRoute) => void;
}

const GLOBAL_HUBS = [
  {
    index: '01',
    city: 'PARIS',
    highlighted: false,
    wide: false,
    description:
      'Led end-to-end corporate event production (50+ attendees), internal communication workflows, and bespoke brand materials.',
  },
  {
    index: '02',
    city: 'DUBAI',
    highlighted: true,
    wide: false,
    description:
      'International modeling & event agency production: managed castings for Prada Kids and Balmain Men, directed photoshoot logistics, prospected 2,000+ talents (1,686 attendees), and elevated brand visibility via social campaigns.',
  },
  {
    index: '03',
    city: 'NEW YORK',
    highlighted: false,
    wide: false,
    description:
      'Spearheaded market expansion and trade show showcases for international luxury spirits brands, aligning cross-Atlantic marketing between Paris and NYC.',
  },
  {
    index: '04',
    city: 'SYDNEY',
    highlighted: false,
    wide: false,
    description:
      'Conducted competitive market intelligence, emerging trend forecasting, and strategic B2B partnership acquisition.',
  },
  {
    index: '05',
    city: 'ALGIERS',
    highlighted: false,
    wide: true,
    description:
      'Managed full event logistics, communication, and VIP guest coordination for a 100+ participant investment colloquium at the Sheraton.',
  },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <>
      {/* 1. ABOUT HERO (Split editorial layout) */}
      <section className="border-b border-[#2E3034] py-16 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5">
            <div className="border border-[#A8A9AD] p-2 bg-[#141518]">
              <div className="relative w-full aspect-[3/4] overflow-hidden bg-[#050608]">
                <video
                  src={MEDIA_ASSETS.aboutRunwayVideo}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                  aria-label="IKEE avant-garde runway production showcase"
                  className="w-full h-full object-cover opacity-55"
                >
                  <source src={MEDIA_ASSETS.aboutRunwayVideo} type="video/mp4" />
                </video>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050608]/80 via-[#050608]/25 to-[#050608]/60"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 shadow-[inset_0_0_48px_rgba(5,6,8,0.85)]"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-6 lg:pl-8">
            <p className="font-label text-label-md uppercase text-[#A8A9AD]">
              ABOUT THE FOUNDER
            </p>
            <h1 className="font-headline text-display-md-mobile lg:text-display-md uppercase text-[#F5F5F7] text-balance">
              CREATIVITY IN MOTION. COMMUNICATION BEYOND BORDERS.
            </h1>
            <p className="font-body text-body-lg text-[#9A9B9F] max-w-prose text-pretty">
              I am Ikrame El Barbouchi, a 5th-year EFAP Communication &amp; Event Management specialist and founder of IKEE. Passionate about high-fashion production and multicultural brand building, I combine rigorous on-site execution with modern AI-driven project management.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="inline-flex items-center justify-center bg-transparent text-[#F5F5F7] border border-[#A8A9AD] px-8 py-4 font-label text-label-lg uppercase whitespace-nowrap shrink-0 transition-colors duration-200 ease-[cubic-bezier(0.2,0,0,1)] hover:bg-[#141518] focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-[#A8A9AD] cursor-pointer"
              >
                Explore Expertise
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTERNATIONAL JOURNEY (5-City Editorial Grid) */}
      <section className="bg-[#141518] border-b border-[#2E3034] py-16 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col gap-16">
          <div className="flex flex-col gap-2 border-b border-[#2E3034] pb-6">
            <p className="font-label text-label-md uppercase text-[#A8A9AD]">
              GLOBAL FOOTPRINT
            </p>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg uppercase text-[#F5F5F7]">
              FROM PARIS TO THE WORLD
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {GLOBAL_HUBS.map((hub) => (
              <article
                key={hub.city}
                className={`bg-[#050608] border p-8 flex flex-col justify-between gap-6 h-full ${
                  hub.highlighted ? 'border-[#A8A9AD]' : 'border-[#2E3034]'
                } ${hub.wide ? 'md:col-span-2 lg:col-span-2' : ''}`}
              >
                <header className="flex items-center justify-between border-b border-[#2E3034] pb-4">
                  <h3 className="font-headline text-headline-md uppercase text-[#F5F5F7]">
                    {hub.city}
                  </h3>
                  <span className="font-label text-label-md uppercase text-[#A8A9AD] tabular-nums">
                    {hub.index}
                  </span>
                </header>
                <p className="font-body text-body-md text-[#9A9B9F] text-pretty">
                  {hub.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. LANGUAGES & CORE SKILLS BAR */}
      <section className="border-b border-[#2E3034] py-8 bg-[#050608]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          <span className="font-label text-label-md uppercase text-[#A8A9AD]">
            LANGUAGES
          </span>
          <p className="font-label text-label-lg uppercase text-[#F5F5F7]">
            FRENCH (Native) • ARABIC (Fluent) • ENGLISH (Upper Intermediate) • SPANISH (Intermediate)
          </p>
        </div>
      </section>
    </>
  );
}
