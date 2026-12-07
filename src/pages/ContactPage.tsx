import { useEffect, useState, type FormEvent } from 'react';
import type { ServiceOption } from '../types';

interface ContactPageProps {
  preselectedService?: ServiceOption | null;
}

const SERVICE_OPTIONS: ServiceOption[] = [
  'Fashion Event Production',
  'Brand Strategy',
  'Communication & AI',
];

export function ContactPage({ preselectedService }: ContactPageProps) {
  const [name, setName] = useState('');
  const [brand, setBrand] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState<ServiceOption>(
    preselectedService ?? 'Fashion Event Production'
  );
  const [message, setMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
    }
  }, [preselectedService]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage(null);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      setErrorMessage('Please enter your name.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setErrorMessage('Please provide a valid email address.');
      return;
    }

    if (trimmedMessage.length < 10) {
      setErrorMessage('Please share a brief overview of your project and timeline.');
      return;
    }

    setSubmitted(true);
    setName('');
    setBrand('');
    setEmail('');
    setMessage('');
  };

  return (
    <section className="py-16 lg:py-28 border-b border-[#2E3034]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        {/* LEFT COLUMN: DIRECT INFO */}
        <div className="lg:col-span-5 flex flex-col gap-8">
          <div className="flex flex-col gap-6">
            <p className="font-label text-label-md uppercase text-[#A8A9AD]">
              CONTACT IKEE
            </p>
            <h1 className="font-headline text-display-md-mobile lg:text-display-md uppercase text-[#F5F5F7] text-balance">
              READY TO PRODUCE YOUR NEXT STATEMENT?
            </h1>
            <p className="font-body text-body-lg text-[#9A9B9F] text-pretty">
              Available for freelance missions, Fashion Week production, and international brand strategy consulting.
            </p>
          </div>

          <div className="border-t border-[#2E3034] pt-8 flex flex-col gap-6">
            <div className="flex flex-col gap-1">
              <span className="font-label text-label-md uppercase text-[#A8A9AD]">
                Location
              </span>
              <p className="font-body text-body-md text-[#F5F5F7]">
                Paris, 75000 — Available Worldwide
              </p>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-label text-label-md uppercase text-[#A8A9AD]">
                Email
              </span>
              <a
                href="mailto:elbarbouchikrame@gmail.com"
                className="font-body text-body-md text-[#F5F5F7] hover:text-[#A8A9AD] transition-colors duration-200"
              >
                elbarbouchikrame@gmail.com
              </a>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-label text-label-md uppercase text-[#A8A9AD]">
                Phone
              </span>
              <a
                href="tel:+33768573068"
                className="font-body text-body-md text-[#F5F5F7] hover:text-[#A8A9AD] transition-colors duration-200 tabular-nums"
              >
                +33 7 68 57 30 68
              </a>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: MINIMALIST DARK FORM */}
        <div className="lg:col-span-7 bg-[#141518] border border-[#2E3034] p-8 lg:p-16">
          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <label className="flex flex-col gap-2">
                <span className="font-label text-label-md uppercase text-[#9A9B9F]">
                  Your Name
                </span>
                <input
                  type="text"
                  name="name"
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (submitted) setSubmitted(false);
                  }}
                  placeholder="Camille Laurent"
                  className="w-full bg-[#050608] border border-[#A8A9AD] text-[#F5F5F7] placeholder-[#9A9B9F]/60 px-4 py-4 text-body-md focus:border-[#E2E2E6] focus:ring-0 focus:outline-none transition-colors duration-200"
                />
              </label>

              <label className="flex flex-col gap-2">
                <span className="font-label text-label-md uppercase text-[#9A9B9F]">
                  Brand / Agency
                </span>
                <input
                  type="text"
                  name="brand"
                  value={brand}
                  onChange={(e) => {
                    setBrand(e.target.value);
                    if (submitted) setSubmitted(false);
                  }}
                  placeholder="Maison / Creative Studio"
                  className="w-full bg-[#050608] border border-[#A8A9AD] text-[#F5F5F7] placeholder-[#9A9B9F]/60 px-4 py-4 text-body-md focus:border-[#E2E2E6] focus:ring-0 focus:outline-none transition-colors duration-200"
                />
              </label>
            </div>

            <label className="flex flex-col gap-2">
              <span className="font-label text-label-md uppercase text-[#9A9B9F]">
                Email Address
              </span>
              <input
                type="email"
                name="email"
                required
                inputMode="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (submitted) setSubmitted(false);
                }}
                placeholder="contact@maison-example.com"
                className="w-full bg-[#050608] border border-[#A8A9AD] text-[#F5F5F7] placeholder-[#9A9B9F]/60 px-4 py-4 text-body-md focus:border-[#E2E2E6] focus:ring-0 focus:outline-none transition-colors duration-200"
              />
            </label>

            <label className="flex flex-col gap-2">
              <span className="font-label text-label-md uppercase text-[#9A9B9F]">
                Service Needed
              </span>
              <select
                name="service"
                value={service}
                onChange={(e) => setService(e.target.value as ServiceOption)}
                className="w-full bg-[#050608] border border-[#A8A9AD] text-[#F5F5F7] px-4 py-4 text-body-md focus:border-[#E2E2E6] focus:ring-0 focus:outline-none transition-colors duration-200"
              >
                {SERVICE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt} className="bg-[#050608] text-[#F5F5F7]">
                    {opt}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-2">
              <span className="font-label text-label-md uppercase text-[#9A9B9F]">
                Tell me about your project &amp; timeline
              </span>
              <textarea
                name="message"
                rows={4}
                required
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (submitted) setSubmitted(false);
                }}
                placeholder="Share your runway dates, target city, or strategic objectives..."
                className="w-full bg-[#050608] border border-[#A8A9AD] text-[#F5F5F7] placeholder-[#9A9B9F]/60 px-4 py-4 text-body-md focus:border-[#E2E2E6] focus:ring-0 focus:outline-none transition-colors duration-200"
              />
            </label>

            {errorMessage && (
              <p role="alert" className="font-body text-body-sm text-[#FF897D]">
                Error: {errorMessage}
              </p>
            )}

            <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <button
                type="submit"
                className="inline-flex items-center justify-center bg-[#A8A9AD] text-[#050608] border border-[#A8A9AD] px-8 py-4 font-label text-label-lg uppercase whitespace-nowrap shrink-0 transition-colors duration-200 ease-[cubic-bezier(0.2,0,0,1)] hover:bg-[#E2E2E6] focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-[#A8A9AD] cursor-pointer"
              >
                Send Inquiry
              </button>

              {submitted && (
                <p role="status" className="font-body text-body-sm text-[#A8A9AD]">
                  Inquiry received. Ikrame El Barbouchi will respond within 24 hours.
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
