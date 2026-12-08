import type { TemplateProps } from '@/core/types/template';
import { buildUrl, type SocialPlatform } from '@/core/utils/social';

function dateLabel(value?: string | null) {
  if (!value) return '';
  return new Date(value).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

export default function TimelineTemplate({ profile, socialLinks, education, experience, level }: TemplateProps) {
  const orderedExperience = [...experience].sort((a, b) => (b.start_date ?? '').localeCompare(a.start_date ?? ''));
  const orderedEducation = [...education].sort((a, b) => (b.year_of_passing ?? 0) - (a.year_of_passing ?? 0));
  const compact = level === 'preview';

  return (
    <article className={`overflow-hidden bg-white text-black ${compact ? 'text-[9px]' : ''}`}>
      <header className="bg-[#f43f5e] px-6 py-10 text-white sm:px-12">
        <div className="flex items-center gap-6">
          {profile.photo_url ? (
            <img src={profile.photo_url} alt="" className="h-24 w-24 rounded-full border-4 border-white/40 object-cover" />
          ) : (
            <div className="flex h-24 w-24 items-center justify-center rounded-full border-4 border-white/40 bg-white/15 font-display text-4xl font-bold">{profile.full_name?.charAt(0).toUpperCase() || 'B'}</div>
          )}
          <div className="min-w-0">
            <h1 className="font-display text-4xl font-bold leading-none">{profile.full_name || 'Your name'}</h1>
            {profile.headline && <p className="mt-2 text-sm font-medium text-white/85">{profile.headline}</p>}
            {(profile.city || profile.country) && <p className="mt-1 text-xs text-white/70">{[profile.city, profile.country].filter(Boolean).join(', ')}</p>}
          </div>
        </div>
      </header>

      <div className="px-6 py-9 sm:px-12">
        {profile.about && (
          <section className="rounded-2xl border-l-4 border-[#f43f5e] bg-[#fff1f3] p-5">
            <p className="leading-relaxed text-black/70">{profile.about}</p>
          </section>
        )}

        {orderedExperience.length > 0 && (
          <section className="mt-9">
            <h2 className="font-display text-xl font-bold text-[#f43f5e]">Experience</h2>
            <div className="relative mt-5 space-y-7 border-l-2 border-rose-100 pl-6">
              {orderedExperience.map((item, index) => (
                <div key={`${item.company}-${item.role}-${index}`} className="relative">
                  <span className="absolute -left-[31px] top-1 h-4 w-4 rounded-full border-4 border-white bg-[#f43f5e] shadow" />
                  <p className="text-xs font-bold uppercase tracking-wide text-black/40">{dateLabel(item.start_date)} – {item.is_current ? 'Present' : dateLabel(item.end_date)}</p>
                  <h3 className="mt-1 font-display text-lg font-bold">{item.role}</h3>
                  <p className="text-sm font-semibold text-black/55">{item.company}{item.location ? ` · ${item.location}` : ''}</p>
                  {item.description && <p className="mt-2 text-sm leading-relaxed text-black/60">{item.description}</p>}
                </div>
              ))}
            </div>
          </section>
        )}

        {orderedEducation.length > 0 && (
          <section className="mt-9">
            <h2 className="font-display text-xl font-bold text-[#f43f5e]">Education</h2>
            <div className="relative mt-5 space-y-6 border-l-2 border-rose-100 pl-6">
              {orderedEducation.map((item, index) => (
                <div key={`${item.institution}-${item.level}-${index}`} className="relative">
                  <span className="absolute -left-[31px] top-1 h-4 w-4 rounded-full border-4 border-white bg-[#f43f5e] shadow" />
                  <h3 className="font-display text-base font-bold">{item.level}{item.field_of_study ? ` · ${item.field_of_study}` : ''}</h3>
                  <p className="text-sm text-black/60">{item.institution}</p>
                  <p className="mt-0.5 text-xs text-black/45">{item.year_of_passing || ''}{item.grade_or_percentage ? ` · ${item.grade_or_percentage}` : ''}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        <section className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-black/10 pt-6 text-sm text-black/65">
          {profile.email && <a href={`mailto:${profile.email}`} className="hover:text-[#f43f5e]">{profile.email}</a>}
          {profile.phone && <a href={`tel:${profile.phone}`} className="hover:text-[#f43f5e]">{profile.phone}</a>}
          {profile.website && <a href={profile.website} target="_blank" rel="noopener noreferrer" className="hover:text-[#f43f5e]">{profile.website.replace(/^https?:\/\//, '')}</a>}
          {socialLinks.map((link) => (
            <a key={`${link.platform}-${link.handle}`} href={buildUrl(link.platform as SocialPlatform, link.handle)} target="_blank" rel="noopener noreferrer" className="hover:text-[#f43f5e]">{link.platform}</a>
          ))}
        </section>
      </div>
    </article>
  );
}
