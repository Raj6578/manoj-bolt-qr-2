import type { TemplateProps } from '@/core/types/template';
import { buildUrl, type SocialPlatform } from '@/core/utils/social';

function dateLabel(value?: string | null) {
  if (!value) return '';
  return new Date(value).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

export default function CorporateTemplate({ profile, socialLinks, education, experience, level }: TemplateProps) {
  const orderedExperience = [...experience].sort((a, b) => (b.start_date ?? '').localeCompare(a.start_date ?? ''));
  const orderedEducation = [...education].sort((a, b) => (b.year_of_passing ?? 0) - (a.year_of_passing ?? 0));
  const compact = level === 'preview';
  const initials = profile.full_name?.charAt(0).toUpperCase() || 'B';

  return (
    <article className={`overflow-hidden bg-white text-black ${compact ? 'text-[9px]' : ''}`}>
      <div className="grid md:grid-cols-[64%_36%]">
        <main className="order-2 px-6 py-8 sm:px-10">
          <header className="border-b-4 border-[#1d4ed8] pb-6">
            <h1 className="font-display text-3xl font-extrabold uppercase leading-none tracking-tight text-[#14213d] sm:text-4xl">{profile.full_name || 'Your name'}</h1>
            {profile.headline && <p className="mt-2 text-sm font-semibold text-[#1d4ed8]">{profile.headline}</p>}
          </header>

          {profile.about && (
            <section className="mt-7">
              <h2 className="mb-3 inline-block bg-[#14213d] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-white">Summary</h2>
              <p className="leading-relaxed text-black/65">{profile.about}</p>
            </section>
          )}

          {orderedExperience.length > 0 && (
            <section className="mt-7">
              <h2 className="mb-4 inline-block bg-[#14213d] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-white">Experience</h2>
              <div className="space-y-5">
                {orderedExperience.map((item, index) => (
                  <div key={`${item.company}-${item.role}-${index}`} className="border-l-4 border-[#1d4ed8]/25 pl-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-base font-bold">{item.role}</h3>
                      <p className="text-xs font-semibold text-black/45">{dateLabel(item.start_date)} – {item.is_current ? 'Present' : dateLabel(item.end_date)}</p>
                    </div>
                    <p className="text-sm font-semibold text-[#1d4ed8]">{item.company}{item.location ? ` · ${item.location}` : ''}</p>
                    {item.description && <p className="mt-1.5 text-sm leading-relaxed text-black/60">{item.description}</p>}
                  </div>
                ))}
              </div>
            </section>
          )}

          {orderedEducation.length > 0 && (
            <section className="mt-7">
              <h2 className="mb-4 inline-block bg-[#14213d] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-white">Education</h2>
              <div className="space-y-4">
                {orderedEducation.map((item, index) => (
                  <div key={`${item.institution}-${item.level}-${index}`} className="border-l-4 border-[#1d4ed8]/25 pl-4">
                    <h3 className="font-display text-sm font-bold">{item.level}{item.field_of_study ? ` · ${item.field_of_study}` : ''}</h3>
                    <p className="text-sm text-black/60">{item.institution} {item.year_of_passing ? `· ${item.year_of_passing}` : ''}{item.grade_or_percentage ? ` · ${item.grade_or_percentage}` : ''}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </main>

        <aside className="order-1 bg-[#14213d] px-6 py-8 text-white sm:px-8">
          {profile.photo_url ? (
            <img src={profile.photo_url} alt="" className="mx-auto h-28 w-28 rounded-sm object-cover ring-2 ring-[#1d4ed8]" />
          ) : (
            <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-sm bg-[#1d4ed8] font-display text-4xl font-extrabold">{initials}</div>
          )}

          <section className="mt-8">
            <h2 className="border-b border-white/25 pb-2 text-[10px] font-bold uppercase tracking-[0.25em] text-[#7ea6ff]">Contact</h2>
            <div className="mt-3 space-y-2 text-sm text-white/75">
              {profile.phone && <a href={`tel:${profile.phone}`} className="block hover:text-white">{profile.phone}</a>}
              {profile.email && <a href={`mailto:${profile.email}`} className="block break-all hover:text-white">{profile.email}</a>}
              {profile.website && <a href={profile.website} target="_blank" rel="noopener noreferrer" className="block break-all hover:text-white">{profile.website.replace(/^https?:\/\//, '')}</a>}
              {(profile.city || profile.country) && <span>{[profile.city, profile.country].filter(Boolean).join(', ')}</span>}
            </div>
          </section>

          {socialLinks.length > 0 && (
            <section className="mt-7">
              <h2 className="border-b border-white/25 pb-2 text-[10px] font-bold uppercase tracking-[0.25em] text-[#7ea6ff]">Profiles</h2>
              <div className="mt-3 space-y-1.5">
                {socialLinks.map((link) => (
                  <a key={`${link.platform}-${link.handle}`} href={buildUrl(link.platform as SocialPlatform, link.handle)} target="_blank" rel="noopener noreferrer" className="block text-sm text-white/75 hover:text-white">{link.platform}</a>
                ))}
              </div>
            </section>
          )}
        </aside>
      </div>
    </article>
  );
}
