import type { PageRoute, ServiceOption } from '../types';

interface ServicesPageProps {
  onNavigate: (page: PageRoute, service?: ServiceOption) => void;
  highlightedService?: ServiceOption | null;
}

const SERVICES_LIST: {
  number: string;
  title: string;
  description: string;
  optionValue: ServiceOption;
}[] = [
  {
    number: '01',
    title: 'FASHION EVENT & RUNWAY PRODUCTION',
    description:
      'Casting direction & talent scouting (models, stylists, creative teams). Backstage & front-of-house logistics, venue coordination, VIP guest management, and on-set photoshoot artistic direction.',
    optionValue: 'Fashion Event Production',
  },
  {
    number: '02',
    title: 'BRAND STRATEGY & INTERNATIONAL POSITIONING',
    description:
      'Global market research, competitive trend analysis, brand DNA architecture, and international market entry strategy across Europe, Middle East, North America, and APAC.',
    optionValue: 'Brand Strategy',
  },
  {
    number: '03',
    title: '360° COMMUNICATION & AI WORKFLOWS',
    description:
      'High-impact social media & press campaigns, brand storytelling, AI-powered content & project workflows, and cross-border stakeholder alignment.',
    optionValue: 'Communication & AI',
  },
];

export function ServicesPage({
  onNavigate,
  highlightedService,
}: ServicesPageProps) {
  return (
    <>
      {/* 1. SERVICES HEADER */}
      <section className="border-b border-[#2E3034] py-16 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col gap-6">
          <p className="font-label text-label-md uppercase text-[#A8A9AD]">
            EXPERTISE &amp; DELIVERABLES
          </p>
          <h1 className="font-headline text-display-lg-mobile lg:text-display-lg uppercase text-[#F5F5F7] max-w-4xl text-balance">
            BESPOKE PRODUCTION &amp; STRATEGIC ADVISORY.
          </h1>
        </div>
      </section>

      {/* 2. THREE DETAILED SERVICE BLOCKS */}
      <section className="bg-[#141518] border-b border-[#2E3034]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 divide-y divide-[#A8A9AD]">
          {SERVICES_LIST.map((service) => {
            const isHighlighted = highlightedService === service.optionValue;
            return (
              <div
                key={service.number}
                className={`py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start transition-colors duration-200 ${
                  isHighlighted ? 'bg-[#1E2024]/50 -mx-4 px-4 lg:-mx-6 lg:px-6' : ''
                }`}
              >
                <div className="lg:col-span-2">
                  <span className="font-headline text-headline-lg uppercase text-[#A8A9AD] tabular-nums">
                    {service.number}
                  </span>
                </div>
                <div className="lg:col-span-10 flex flex-col gap-4">
                  <h2 className="font-headline text-headline-md uppercase text-[#F5F5F7]">
                    {service.title}
                  </h2>
                  <p className="font-body text-body-lg text-[#9A9B9F] max-w-prose text-pretty">
                    {service.description}
                  </p>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => onNavigate('contact', service.optionValue)}
                      className="font-label text-label-md uppercase text-[#F5F5F7] border-b border-[#A8A9AD] pb-1 hover:text-[#E2E2E6] hover:border-[#E2E2E6] transition-colors duration-200 cursor-pointer"
                    >
                      Inquire About {service.optionValue}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. CTA BAR */}
      <section className="py-16 lg:py-28 border-b border-[#2E3034]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="flex flex-col gap-2">
            <p className="font-label text-label-md uppercase text-[#A8A9AD]">
              TAILORED ENGAGEMENT
            </p>
            <h2 className="font-headline text-headline-md uppercase text-[#F5F5F7]">
              BESPOKE SCOPE FOR YOUR HOUSE.
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="inline-flex items-center justify-center bg-[#A8A9AD] text-[#050608] border border-[#A8A9AD] px-8 py-4 font-label text-label-lg uppercase whitespace-nowrap shrink-0 transition-colors duration-200 ease-[cubic-bezier(0.2,0,0,1)] hover:bg-[#E2E2E6] focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-[#A8A9AD] cursor-pointer"
          >
            Request A Custom Proposal
          </button>
        </div>
      </section>
    </>
  );
}
