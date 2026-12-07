import { MEDIA_ASSETS, type PageRoute, type ServiceOption } from '../types';
import { ResilientImage } from '../components/ResilientImage';

interface HomePageProps {
  onNavigate: (page: PageRoute, service?: ServiceOption) => void;
}

const APPROACH_PILLARS: {
  number: string;
  title: string;
  description: string;
  service: ServiceOption;
}[] = [
  {
    number: '01 / RUNWAY & EVENT PRODUCTION',
    title: 'Runway & Event Production',
    description:
      'Casting direction, backstage logistics, and VIP front-of-house execution.',
    service: 'Fashion Event Production',
  },
  {
    number: '02 / GLOBAL BRAND STRATEGY',
    title: 'Global Brand Strategy',
    description:
      'Cross-cultural positioning and market expansion across Europe, Middle East, US, and APAC.',
    service: 'Brand Strategy',
  },
  {
    number: '03 / AI-DRIVEN COMMUNICATION',
    title: 'AI-Driven Communication',
    description:
      '360° campaigns and AI-optimized creative workflows for modern luxury houses.',
    service: 'Communication & AI',
  },
];

const PROOF_METRICS = [
  {
    value: '2,000+',
    description: 'Models & talents prospected globally (1,686 casting attendees)',
    tabular: true,
  },
  {
    value: '5 HUBS',
    description: 'International footprint: Paris, Dubai, New York, Sydney & Algiers',
    tabular: true,
  },
  {
    value: 'LUXURY',
    description: 'Casting management & coordination for Prada Kids & Balmain Men',
    tabular: false,
  },
  {
    value: '100+',
    description: 'VIP guests & stakeholders coordinated across high-level international events',
    tabular: true,
  },
];

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <>
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[calc(100vh-5rem)] bg-[#050608] flex items-end lg:items-center overflow-hidden border-b border-[#2E3034]">
        <ResilientImage
          src={MEDIA_ASSETS.heroRunway}
          alt="Avant-garde dark fashion runway production with dramatic silver spotlight"
          className="absolute inset-0 z-10 w-full h-full object-cover object-center opacity-75 animate-runway-ambient"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 z-10 bg-gradient-to-t from-[#050608] via-[#050608]/65 to-[#050608]/40"
        />

        <div className="relative z-20 max-w-7xl mx-auto w-full px-6 lg:px-12 py-16 lg:py-28">
          <div className="max-w-4xl flex flex-col gap-6">
            <p className="font-label text-label-md uppercase text-[#E2E2E6]">
              IKEE — PARIS • DUBAI • NEW YORK • SYDNEY
            </p>
            <h1 className="font-headline text-display-lg-mobile lg:text-display-lg uppercase text-[#F5F5F7] text-balance">
              IKEE el barbouchi
            </h1>
            <p className="font-body text-body-lg text-[#9A9B9F] max-w-2xl text-pretty">
              Freelance Fashion Event Production, Brand Strategy &amp; Global Communication by Ikrame El Barbouchi.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center justify-center bg-[#A8A9AD] text-[#050608] border border-[#A8A9AD] px-8 py-4 font-label text-label-lg uppercase whitespace-nowrap shrink-0 transition-colors duration-200 ease-[cubic-bezier(0.2,0,0,1)] hover:bg-[#E2E2E6] focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-[#A8A9AD] cursor-pointer"
              >
                Start A Project
              </button>

              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="inline-flex items-center justify-center bg-transparent text-[#F5F5F7] border border-[#A8A9AD] px-8 py-4 font-label text-label-lg uppercase whitespace-nowrap shrink-0 transition-colors duration-200 ease-[cubic-bezier(0.2,0,0,1)] hover:bg-[#141518] focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-[#A8A9AD] cursor-pointer"
              >
                Explore Journey
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. THE CHALLENGE SECTION */}
      <section className="border-b border-[#2E3034] py-16 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4">
            <p className="font-label text-label-md uppercase text-[#A8A9AD]">
              THE CHALLENGE
            </p>
          </div>
          <div className="lg:col-span-8 flex flex-col gap-6">
            <h2 className="font-headline text-display-md-mobile lg:text-display-md uppercase text-[#F5F5F7] text-balance">
              GREAT COLLECTIONS FAIL WITHOUT CULTURAL IMPACT.
            </h2>
            <p className="font-body text-body-lg text-[#9A9B9F] max-w-prose text-pretty">
              In an oversaturated fashion landscape, traditional runways and fragmented communication go unnoticed. Emerging houses and luxury brands need cohesive storytelling that bridges backstage precision with front-row emotion.
            </p>
          </div>
        </div>
      </section>

      {/* 3. THE SOLUTION SECTION */}
      <section className="bg-[#141518] border-b border-[#2E3034] py-16 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col gap-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4">
              <p className="font-label text-label-md uppercase text-[#A8A9AD]">
                THE IKEE APPROACH
              </p>
            </div>
            <div className="lg:col-span-8 flex flex-col gap-6">
              <h2 className="font-headline text-display-md-mobile lg:text-display-md uppercase text-[#F5F5F7] text-balance">
                END-TO-END CREATIVE PRODUCTION &amp; BRAND STRATEGY.
              </h2>
              <p className="font-body text-body-lg text-[#9A9B9F] max-w-prose text-pretty">
                From high-stakes casting and runway logistics to international brand positioning and AI-enhanced workflows, IKEE transforms creative visions into unforgettable global moments.
              </p>
            </div>
          </div>

          {/* 3 Feature Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {APPROACH_PILLARS.map((pillar) => (
              <article
                key={pillar.number}
                className="bg-[#050608] border border-[#A8A9AD] p-8 flex flex-col justify-between gap-8 h-full transition-colors duration-200 hover:bg-[#1E2024]/40"
              >
                <header className="flex flex-col gap-2">
                  <p className="font-label text-label-md uppercase text-[#A8A9AD]">
                    {pillar.number}
                  </p>
                </header>
                <div className="flex flex-col gap-6">
                  <p className="font-body text-body-md text-[#9A9B9F]">
                    {pillar.description}
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate('services', pillar.service)}
                    className="self-start font-label text-label-md uppercase text-[#F5F5F7] border-b border-[#2E3034] pb-1 hover:border-[#A8A9AD] transition-colors duration-200 cursor-pointer"
                  >
                    Explore Scope
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PROOF & KEY METRICS SECTION */}
      <section className="border-b border-[#2E3034] py-16 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#2E3034]">
            {PROOF_METRICS.map((metric) => (
              <div
                key={metric.value}
                className="border-r border-b border-[#2E3034] p-8 flex flex-col gap-4"
              >
                <span
                  className={`font-headline text-display-md-mobile lg:text-display-md uppercase text-[#F5F5F7] ${
                    metric.tabular ? 'tabular-nums' : ''
                  }`}
                >
                  {metric.value}
                </span>
                <p className="font-body text-body-sm text-[#9A9B9F]">
                  {metric.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FINAL CTA BANNER */}
      <section className="relative overflow-hidden py-28 border-b border-[#2E3034]">
        <ResilientImage
          src={MEDIA_ASSETS.chromeCathedralPrimary}
          fallbackSrc={MEDIA_ASSETS.chromeCathedralFallback}
          alt="IKEE metallic chrome emblem in gothic cathedral"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-[#050608]/70" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 flex flex-col items-start lg:items-center lg:text-center gap-8">
          <h2 className="font-headline text-display-md-mobile lg:text-display-md uppercase text-[#F5F5F7] max-w-3xl text-balance">
            LET’S CREATE EXPERIENCES TOGETHER.
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="inline-flex items-center justify-center bg-[#A8A9AD] text-[#050608] border border-[#A8A9AD] px-8 py-4 font-label text-label-lg uppercase whitespace-nowrap shrink-0 transition-colors duration-200 ease-[cubic-bezier(0.2,0,0,1)] hover:bg-[#E2E2E6] focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-[#A8A9AD] cursor-pointer"
          >
            Get In Touch
          </button>
        </div>
      </section>
    </>
  );
}
