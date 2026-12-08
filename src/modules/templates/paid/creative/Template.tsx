import { Palette } from 'lucide-react';
import type { TemplateProps } from '@/core/types/template';
import { buildUrl, type SocialPlatform } from '@/core/utils/social';

function dateLabel(value?: string | null) {
  if (!value) return '';
  return new Date(value).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

export default function CreativeTemplate({ profile, socialLinks, education, experience, level }: TemplateProps) {
  const orderedExperience = [...experience].sort((a, b) => (b.start_date ?? '').localeCompare(a.start_date ?? ''));
  const orderedEducation = [...education].sort((a, b) => (b.year_of_passing ?? 0) - (a.year_of_passing ?? 0));
  const compact = level === 'preview';

  return (
    <article className={`overflow-hidden bg-white text-black ${compact ? 'text-[9px]' : ''}`}>
      <div className="grid md:grid-cols-[42%_58%]">
        <aside className="relative bg-[#1e1b4b] px-6 py-10 text-white sm:px-9">
          <div className="absolute -left-14 top-16 h-40 w-40 rounded-full bg-[#f97362] opacity-70" />
          <div className="absolute -left-6 top-32 h-24 w-24 rounded-full bg-[#fbbf24] opacity-80" />
          <div className="relative">
            {profile.photo_url ? (
              <img src={profile.photo_url} alt="" className="h-28 w-28 rounded-2xl object-cover" />
            ) : (
              <div className="flex h-28 w-28 items-center justify-center rounded-2xl bg-[#f97362] font-display text-4xl font-bold">{profile.full_name?.charAt(0).toUpperCase() || 'B'}</div>
            )}
            <h1 className="mt-6 font-display text-3xl font-bold leading-tight">{profile.full_name || 'Your name'}</h1>
            {profile.headline && <p className="mt-2 text-sm text-white/70">{profile.headline}</p>}

            {(profile.phone || profile.email) && (
              <section className="mt-8">
                <h2 className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.25em] text-[#fbbf24]"><Palette size={12} />Contact</h2>
                <div className="mt-3 space-y-2 text-sm text-white/75">
                  {profile.phone && <a href={`tel:${profile.phone}`} className="block hover:text-white">{profile.phone}</a>}
                  {profile.email && <a href={`mailto:${profile.email}`} className="block break-all hover:text-white">{profile.email}</a>}
                </div>
              </section>
            )}

            {socialLinks.length > 0 && (
              <section className="mt-8">
                <h2 className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#fbbf24]">Follow</h2>
                <div className="mt-3 space-y-1.5">
                  {socialLinks.map((link) => (
                    <a key={`${link.platform}-${link.handle}`} href={buildUrl(link.platform as SocialPlatform, link.handle)} target="_blank" rel="noopener noreferrer" className="block text-sm text-white/75 hover:text-white">{link.platform} — {link.handle}</a>
                  ))}
                </div>
              </section>
            )}
          </div>
        </aside>

        <main className="px-6 py-10 sm:px-9">
          {profile.about && (
            <section>
              <h2 className="font-display text-2xl font-bold text-[#1e1b4b]">Hello</h2>
              <p className="mt-3 leading-relaxed text-black/65">{profile.about}</p>
            </section>
          )}

          {orderedExperience.length > 0 && (
            <section className="mt-9">
              <h2 className="font-display text-2xl font-bold text-[#f97362]">Work</h2>
              <div className="mt-5 space-y-6">
                {orderedExperience.map((item, index) => (
                  <div key={`${item.company}-${item.role}-${index}`} className="relative border-l-[3px] border-dashed border-[#f97362] pl-5">
                    <span className="absolute -left-[9px] top-1 h-3.5 w-3.5 rounded-full border-2 border-[#f97362] bg-white" />
                    <p className="text-xs font-bold uppercase tracking-wide text-black/40">{dateLabel(item.start_date)} – {item.is_current ? 'Now' : dateLabel(item.end_date)}</p>
                    <h3 className="mt-1 font-display text-lg font-bold">{item.role}</h3>
                    <p className="text-sm font-semibold text-black/50">{item.company}{item.location ? ` · ${item.location}` : ''}</p>
                    {item.description && <p className="mt-2 text-sm leading-relaxed text-black/60">{item.description}</p>}
                  </div>
                ))}
              </div>
            </section>
          )}

          {orderedEducation.length > 0 && (
            <section className="mt-9">
              <h2 className="font-display text-2xl font-bold text-[#1e1b4b]">Study</h2>
              <div className="mt-5 space-y-5">
                {orderedEducation.map((item, index) => (
                  <div key={`${item.institution}-${item.level}-${index}`} className="rounded-2xl bg-[#f4f2ff] p-4">
                    <p className="font-display text-base font-bold text-[#1e1b4b]">{item.level}</p>
                    <p className="mt-0.5 text-sm text-black/60">{item.institution}{item.field_of_study ? ` · ${item.field_of_study}` : ''}</p>
                    <p className="mt-1 text-xs font-semibold text-[#f97362]">{item.year_of_passing || ''}{item.grade_or_percentage ? ` · ${item.grade_or_percentage}` : ''}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {(profile.website || profile.city || profile.country) && (
            <section className="mt-8 flex flex-wrap gap-x-5 gap-y-1 text-sm text-black/60">
              {profile.website && <a href={profile.website} target="_blank" rel="noopener noreferrer" className="underline decoration-[#f97362] underline-offset-4 hover:text-[#f97362]">{profile.website.replace(/^https?:\/\//, '')}</a>}
              {(profile.city || profile.country) && <span>{[profile.city, profile.country].filter(Boolean).join(', ')}</span>}
            </section>
          )}
        </main>
      </div>
    </article>
  );
}
