import type { TemplateProps } from '@/core/types/template';
import { buildUrl, type SocialPlatform } from '@/core/utils/social';

function dateLabel(value?: string | null) {
  if (!value) return '';
  return new Date(value).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

export default function AirTemplate({ profile, socialLinks, education, experience, level }: TemplateProps) {
  const orderedExperience = [...experience].sort((a, b) => (b.start_date ?? '').localeCompare(a.start_date ?? ''));
  const orderedEducation = [...education].sort((a, b) => (b.year_of_passing ?? 0) - (a.year_of_passing ?? 0));
  const compact = level === 'preview';

  return (
    <article className={`overflow-hidden bg-white text-black ${compact ? 'text-[9px]' : ''}`}>
      <header className="flex flex-col items-center gap-5 bg-gradient-to-b from-teal-50 to-white px-6 py-12 text-center sm:px-12">
        {profile.photo_url ? (
          <img src={profile.photo_url} alt="" className="h-28 w-28 rounded-full object-cover shadow-md" />
        ) : (
          <div className="flex h-28 w-28 items-center justify-center rounded-full bg-teal-100 font-display text-4xl font-bold text-teal-700">{profile.full_name?.charAt(0).toUpperCase() || 'B'}</div>
        )}
        <div>
          <h1 className="font-display text-4xl font-bold leading-none tracking-tight">{profile.full_name || 'Your name'}</h1>
          {profile.headline && <p className="mt-3 text-sm text-black/55">{profile.headline}</p>}
        </div>
        {(profile.email || profile.phone || profile.website || profile.city || profile.country) && (
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 text-sm text-black/60">
            {profile.email && <a href={`mailto:${profile.email}`} className="hover:text-teal-700">{profile.email}</a>}
            {profile.phone && <a href={`tel:${profile.phone}`} className="hover:text-teal-700">{profile.phone}</a>}
            {profile.website && <a href={profile.website} target="_blank" rel="noopener noreferrer" className="hover:text-teal-700">{profile.website.replace(/^https?:\/\//, '')}</a>}
            {(profile.city || profile.country) && <span>{[profile.city, profile.country].filter(Boolean).join(', ')}</span>}
          </div>
        )}
      </header>

      <div className="mx-auto max-w-3xl space-y-9 px-6 py-10 sm:px-10">
        {profile.about && (
          <section>
            <h2 className="text-center text-[11px] font-bold uppercase tracking-[0.3em] text-teal-700">About</h2>
            <p className="mt-4 text-center leading-relaxed text-black/65">{profile.about}</p>
          </section>
        )}

        {orderedExperience.length > 0 && (
          <section>
            <h2 className="text-center text-[11px] font-bold uppercase tracking-[0.3em] text-teal-700">Experience</h2>
            <div className="mt-6 space-y-7">
              {orderedExperience.map((item, index) => (
                <div key={`${item.company}-${item.role}-${index}`} className="rounded-2xl bg-teal-50/60 p-5 text-center transition-shadow hover:shadow-md">
                  <p className="text-xs font-semibold text-teal-700">{dateLabel(item.start_date)} – {item.is_current ? 'Present' : dateLabel(item.end_date)}</p>
                  <h3 className="mt-1.5 font-display text-lg font-bold">{item.role}</h3>
                  <p className="text-sm text-black/55">{item.company}{item.location ? ` · ${item.location}` : ''}</p>
                  {item.description && <p className="mt-2 text-sm leading-relaxed text-black/60">{item.description}</p>}
                </div>
              ))}
            </div>
          </section>
        )}

        {orderedEducation.length > 0 && (
          <section>
            <h2 className="text-center text-[11px] font-bold uppercase tracking-[0.3em] text-teal-700">Education</h2>
            <div className="mt-6 space-y-4">
              {orderedEducation.map((item, index) => (
                <div key={`${item.institution}-${item.level}-${index}`} className="rounded-2xl bg-teal-50/60 p-4 text-center">
                  <h3 className="font-display text-base font-bold">{item.level}{item.field_of_study ? ` · ${item.field_of_study}` : ''}</h3>
                  <p className="text-sm text-black/55">{item.institution}</p>
                  <p className="mt-0.5 text-xs text-black/45">{item.year_of_passing || ''}{item.grade_or_percentage ? ` · ${item.grade_or_percentage}` : ''}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {socialLinks.length > 0 && (
          <section className="border-t border-teal-100 pt-7 text-center">
            <h2 className="text-[11px] font-bold uppercase tracking-[0.3em] text-teal-700">Find me online</h2>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              {socialLinks.map((link) => (
                <a key={`${link.platform}-${link.handle}`} href={buildUrl(link.platform as SocialPlatform, link.handle)} target="_blank" rel="noopener noreferrer" className="rounded-full bg-teal-50 px-4 py-1.5 text-xs font-semibold text-teal-800 transition-colors hover:bg-teal-100">{link.platform}</a>
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
