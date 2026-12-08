import type { TemplateProps } from '@/core/types/template';
import { buildUrl, type SocialPlatform } from '@/core/utils/social';

function dateLabel(value?: string | null) {
  if (!value) return '';
  return new Date(value).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

export default function BoldTemplate({ profile, socialLinks, education, experience, level }: TemplateProps) {
  const orderedExperience = [...experience].sort((a, b) => (b.start_date ?? '').localeCompare(a.start_date ?? ''));
  const orderedEducation = [...education].sort((a, b) => (b.year_of_passing ?? 0) - (a.year_of_passing ?? 0));
  const compact = level === 'preview';
  const initials = profile.full_name?.charAt(0).toUpperCase() || 'B';

  return (
    <article className={`overflow-hidden bg-white text-black ${compact ? 'text-[9px]' : ''}`}>
      <header className="relative overflow-hidden bg-lime-300 px-6 py-10 sm:px-12">
        <span className="absolute -right-8 -top-10 font-display text-[9rem] font-bold leading-none text-black/10">{initials}</span>
        <div className="relative">
          <h1 className="font-display text-5xl font-extrabold uppercase leading-[0.95] tracking-tight">{profile.full_name || 'Your name'}</h1>
          {profile.headline && <p className="mt-3 inline-block bg-black px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-lime-300">{profile.headline}</p>}
        </div>
      </header>

      <div className="px-6 py-9 sm:px-12">
        {(profile.email || profile.phone || profile.website || profile.city || profile.country) && (
          <section className="grid gap-2 border-b-2 border-black pb-6 text-sm font-semibold sm:grid-cols-2">
            {profile.email && <a href={`mailto:${profile.email}`} className="underline underline-offset-4 hover:text-black/60">{profile.email}</a>}
            {profile.phone && <a href={`tel:${profile.phone}`} className="underline underline-offset-4 hover:text-black/60">{profile.phone}</a>}
            {profile.website && <a href={profile.website} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-black/60">{profile.website.replace(/^https?:\/\//, '')}</a>}
            {(profile.city || profile.country) && <span>{[profile.city, profile.country].filter(Boolean).join(', ')}</span>}
          </section>
        )}

        {profile.about && (
          <section className="mt-7">
            <h2 className="font-display text-lg font-extrabold uppercase">About</h2>
            <p className="mt-2 leading-relaxed text-black/65">{profile.about}</p>
          </section>
        )}

        {orderedExperience.length > 0 && (
          <section className="mt-7">
            <h2 className="font-display text-lg font-extrabold uppercase">Experience</h2>
            <div className="mt-4 space-y-5">
              {orderedExperience.map((item, index) => (
                <div key={`${item.company}-${item.role}-${index}`} className="border-2 border-black p-4 transition-shadow hover:shadow-[4px_4px_0_0_#000]">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-base font-bold uppercase">{item.role}</h3>
                    <p className="text-xs font-bold">{dateLabel(item.start_date)} – {item.is_current ? 'Present' : dateLabel(item.end_date)}</p>
                  </div>
                  <p className="text-sm font-semibold text-black/60">{item.company}{item.location ? ` · ${item.location}` : ''}</p>
                  {item.description && <p className="mt-1.5 text-sm leading-relaxed text-black/60">{item.description}</p>}
                </div>
              ))}
            </div>
          </section>
        )}

        {orderedEducation.length > 0 && (
          <section className="mt-7">
            <h2 className="font-display text-lg font-extrabold uppercase">Education</h2>
            <div className="mt-4 space-y-4">
              {orderedEducation.map((item, index) => (
                <div key={`${item.institution}-${item.level}-${index}`} className="border-2 border-black p-4 transition-shadow hover:shadow-[4px_4px_0_0_#000]">
                  <h3 className="font-display text-sm font-bold uppercase">{item.level}{item.field_of_study ? ` · ${item.field_of_study}` : ''}</h3>
                  <p className="text-sm text-black/60">{item.institution} {item.year_of_passing ? `· ${item.year_of_passing}` : ''}{item.grade_or_percentage ? ` · ${item.grade_or_percentage}` : ''}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {socialLinks.length > 0 && (
          <section className="mt-7 flex flex-wrap gap-2">
            {socialLinks.map((link) => (
              <a key={`${link.platform}-${link.handle}`} href={buildUrl(link.platform as SocialPlatform, link.handle)} target="_blank" rel="noopener noreferrer" className="border-2 border-black px-3 py-1.5 text-xs font-bold uppercase transition-colors hover:bg-lime-300">{link.platform}</a>
            ))}
          </section>
        )}
      </div>
    </article>
  );
}
