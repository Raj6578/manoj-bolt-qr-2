import { Link } from 'react-router-dom';
import { ArrowRight, Check, Lock } from 'lucide-react';
import { SiteLayout } from '@/core/ui/SiteLayout';
import { templateRegistry } from '@/modules/templates/registry';
import type { TemplateEducation, TemplateExperience, TemplateProfile, TemplateSocialLink } from '@/core/types/template';

const previewProfile: TemplateProfile = {
  full_name: 'Alex Morgan',
  headline: 'Product designer · New York',
  about: 'I make useful things feel simple.',
  business_name: 'Independent creator',
  city: 'New York',
  country: 'USA',
  email: 'alex@example.com',
  phone: '+1 555 0100',
  website: 'https://alexmorgan.design',
};
const previewSocialLinks: TemplateSocialLink[] = [{ platform: 'LinkedIn', handle: 'alexmorgan' }, { platform: 'GitHub', handle: 'alexmorgan' }];
const previewEducation: TemplateEducation[] = [{ level: 'Graduation', institution: 'Design Institute', field_of_study: 'Product Design', year_of_passing: 2020 }];
const previewExperience: TemplateExperience[] = [{ company: 'Northstar Studio', role: 'Product designer', location: 'New York', start_date: '2021-01-01', is_current: true, description: 'Making complex products feel clear.' }];

export default function ThemesPage() {
  const templates = Object.values(templateRegistry);

  return (
    <SiteLayout>
      <section className="mx-auto max-w-7xl px-5 pb-12 pt-14 sm:px-8 sm:pt-20">
        <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-3 py-1.5 text-xs font-semibold shadow-sm">
          <span className="h-2 w-2 rounded-full bg-lime-500" /> Template gallery
        </p>
        <h1 className="max-w-3xl font-display text-4xl font-extrabold leading-[1.02] tracking-[-0.04em] sm:text-6xl">Pick a theme. Own the first impression.</h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-black/55 sm:text-lg">
          Every theme below is a live preview with the same sample profile. Free themes are ready to use the moment you sign up — premium themes cost less than a coffee.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {templates.map(({ meta, component: Template }) => (
            <article key={meta.key} className="group flex flex-col overflow-hidden rounded-3xl border-2 border-black/10 bg-white transition-all hover:-translate-y-1 hover:border-black/30 hover:shadow-xl">
              <div className="relative h-72 overflow-hidden border-b border-black/8 bg-bq-bg">
                <div className="origin-top scale-[0.55] transition-transform duration-300 group-hover:scale-[0.62]">
                  <Template profile={previewProfile} socialLinks={previewSocialLinks} education={previewEducation} experience={previewExperience} level="preview" />
                </div>
                {meta.isPremium && (
                  <span className="absolute left-4 top-4 flex items-center gap-1 rounded-full bg-black px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-lime-300 shadow">
                    <Lock size={10} /> ${meta.price.toFixed(2)}
                  </span>
                )}
                {!meta.isPremium && (
                  <span className="absolute left-4 top-4 flex items-center gap-1 rounded-full bg-lime-300 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-black shadow">
                    <Check size={10} strokeWidth={3} /> Free
                  </span>
                )}
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h2 className="font-display text-xl font-bold">{meta.name}</h2>
                <p className="mt-1 flex-1 text-sm leading-relaxed text-black/50">{meta.description || 'A polished BioQR theme.'}</p>
                <Link
                  to={meta.isPremium ? '/signup' : '/signup'}
                  className={`mt-5 inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition-transform hover:-translate-y-0.5 ${
                    meta.isPremium ? 'bg-bq-dark text-lime-300 shadow-[4px_4px_0_0_#c9f03d]' : 'bg-lime-300 text-black shadow-[4px_4px_0_0_rgba(0,0,0,0.85)]'
                  }`}
                >
                  {meta.isPremium ? `Unlock for $${meta.price.toFixed(2)}` : 'Use for free'} <ArrowRight size={14} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8">
        <div className="rounded-[2rem] bg-bq-dark px-6 py-12 text-center text-white sm:px-12">
          <h2 className="mx-auto max-w-2xl font-display text-3xl font-bold leading-tight sm:text-4xl">One profile. Every theme.</h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-white/60 sm:text-base">
            Your data stays the same — switching themes restyles your public page, QR code and resume PDF instantly.
          </p>
          <Link to="/signup" className="mt-7 inline-flex items-center gap-2 rounded-full bg-lime-300 px-7 py-3.5 text-sm font-bold text-black shadow-[4px_4px_0_0_rgba(255,255,255,0.25)] transition-transform hover:-translate-y-0.5">
            Create your biodata <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </SiteLayout>
  );
}
