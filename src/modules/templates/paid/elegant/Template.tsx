import type { TemplateProps } from '@/core/types/template';
import { buildUrl, type SocialPlatform } from '@/core/utils/social';

function dateLabel(value?: string | null) {
  if (!value) return '';
  return new Date(value).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

export default function ElegantTemplate({ profile, socialLinks, education, experience, level }: TemplateProps) {
  const orderedExperience = [...experience].sort((a, b) => (b.start_date ?? '').localeCompare(a.start_date ?? ''));
  const orderedEducation = [...education].sort((a, b) => (b.year_of_passing ?? 0) - (a.year_of_passing ?? 0));
  const compact = level === 'preview';

  return (
    <article className={`overflow-hidden bg-[#faf8f5] text-black ${compact ? 'text-[9px]' : ''}`}>
      <header className="px-8 pt-12 text-center sm:px-14">
        {profile.photo_url && <img src={profile.photo_url} alt="" className="mx-auto h-24 w-24 rounded-full object-cover ring-1 ring-black/10" />}
        <p className="mt-4 text-[10px] uppercase tracking-[0.45em] text-[#9a7b4f]">{[profile.city, profile.country].filter(Boolean).join(' · ') || 'Portfolio'}</p>
        <h1 className="mt-3 font-serif text-4xl italic leading-tight sm:text-5xl">{profile.full_name || 'Your name'}</h1>
        <div className="mx-auto mt-5 flex items-center gap-3">
          <span className="h-px flex-1 bg-black/15" />
          <span className="h-1.5 w-1.5 rotate-45 bg-[#9a7b4f]" />
          <span className="h-px flex-1 bg-black/15" />
        </div>
        {profile.headline && <p className="mt-4 text-sm text-black/55">{profile.headline}</p>}
      </header>

      <div className="space-y-10 px-8 py-10 sm:px-14">
        {profile.about && (
          <section className="text-center">
            <p className="mx-auto max-w-2xl font-serif text-base italic leading-relaxed text-black/70">{profile.about}</p>
          </section>
        )}

        {orderedExperience.length > 0 && (
          <section>
            <h2 className="text-center text-[11px] font-semibold uppercase tracking-[0.4em] text-[#9a7b4f]">Experience</h2>
            <div className="mt-7 space-y-8">
              {orderedExperience.map((item, index) => (
                <div key={`${item.company}-${item.role}-${index}`} className="text-center">
                  <p className="text-xs uppercase tracking-[0.2em] text-black/40">{dateLabel(item.start_date)} – {item.is_current ? 'Present' : dateLabel(item.end_date)}</p>
                  <h3 className="mt-2 font-serif text-xl italic">{item.role}</h3>
                  <p className="mt-1 text-sm font-semibold text-black/55">{item.company}{item.location ? ` · ${item.location}` : ''}</p>
                  {item.description && <p className="mx-auto mt-2 max-w-2xl text-sm leading-relaxed text-black/60">{item.description}</p>}
                </div>
              ))}
            </div>
          </section>
        )}

        {orderedEducation.length > 0 && (
          <section>
            <h2 className="text-center text-[11px] font-semibold uppercase tracking-[0.4em] text-[#9a7b4f]">Education</h2>
            <div className="mt-7 space-y-6">
              {orderedEducation.map((item, index) => (
                <div key={`${item.institution}-${item.level}-${index}`} className="text-center">
                  <h3 className="font-serif text-lg italic">{item.level}{item.field_of_study ? ` · ${item.field_of_study}` : ''}</h3>
                  <p className="mt-0.5 text-sm text-black/55">{item.institution}</p>
                  <p className="mt-1 text-xs text-black/40">{item.year_of_passing || ''}{item.grade_or_percentage ? ` · ${item.grade_or_percentage}` : ''}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        <section className="border-t border-black/10 pt-8 text-center">
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-black/60">
            {profile.email && <a href={`mailto:${profile.email}`} className="hover:text-black">{profile.email}</a>}
            {profile.phone && <a href={`tel:${profile.phone}`} className="hover:text-black">{profile.phone}</a>}
            {profile.website && <a href={profile.website} target="_blank" rel="noopener noreferrer" className="hover:text-black">{profile.website.replace(/^https?:\/\//, '')}</a>}
          </div>
          {socialLinks.length > 0 && (
            <div className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-xs uppercase tracking-[0.2em] text-black/45">
              {socialLinks.map((link) => (
                <a key={`${link.platform}-${link.handle}`} href={buildUrl(link.platform as SocialPlatform, link.handle)} target="_blank" rel="noopener noreferrer" className="hover:text-[#9a7b4f]">{link.platform}</a>
              ))}
            </div>
          )}
        </section>
      </div>
    </article>
  );
}
