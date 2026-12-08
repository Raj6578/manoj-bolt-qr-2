import { Mail, MapPin, Phone } from 'lucide-react';
import type { TemplateProps } from '@/core/types/template';
import { buildUrl, type SocialPlatform } from '@/core/utils/social';

function dateLabel(value?: string | null) {
  if (!value) return '';
  return new Date(value).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

export default function ExecutiveTemplate({ profile, socialLinks, education, experience, level }: TemplateProps) {
  const orderedExperience = [...experience].sort((a, b) => (b.start_date ?? '').localeCompare(a.start_date ?? ''));
  const orderedEducation = [...education].sort((a, b) => (b.year_of_passing ?? 0) - (a.year_of_passing ?? 0));
  const compact = level === 'preview';
  const initials = profile.full_name?.split(' ').map((p) => p.charAt(0).toUpperCase()).slice(0, 2).join('') || 'B';

  return (
    <article className={`overflow-hidden bg-white text-black ${compact ? 'text-[9px]' : ''}`}>
      <header className="bg-[#101820] px-6 py-10 text-white sm:px-12 sm:py-12">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-[0.4em] text-[#c8a35a]">Executive Profile</p>
            <h1 className="mt-3 font-display text-4xl font-bold leading-none tracking-tight sm:text-5xl">{profile.full_name || 'Your name'}</h1>
            {profile.headline && <p className="mt-3 text-sm font-medium text-white/60">{profile.headline}</p>}
          </div>
          {profile.photo_url ? (
            <img src={profile.photo_url} alt="" className="h-24 w-24 shrink-0 rounded-sm border-2 border-[#c8a35a] object-cover" />
          ) : (
            <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-sm border-2 border-[#c8a35a] bg-white/5 font-display text-3xl font-bold text-[#c8a35a]">{initials}</div>
          )}
        </div>
        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/15 pt-5 text-xs text-white/70">
          {profile.email && <a href={`mailto:${profile.email}`} className="hover:text-white">{profile.email}</a>}
          {profile.phone && <a href={`tel:${profile.phone}`} className="hover:text-white">{profile.phone}</a>}
          {profile.website && <a href={profile.website} target="_blank" rel="noopener noreferrer" className="hover:text-white">{profile.website.replace(/^https?:\/\//, '')}</a>}
          {(profile.city || profile.country) && <span>{[profile.city, profile.country].filter(Boolean).join(', ')}</span>}
        </div>
      </header>

      <div className="px-6 py-8 sm:px-12 sm:py-10">
        {profile.about && (
          <section>
            <h2 className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.3em] text-black/40"><span className="h-px w-8 bg-[#c8a35a]" />Profile</h2>
            <p className="mt-4 max-w-3xl leading-relaxed text-black/65">{profile.about}</p>
          </section>
        )}

        {orderedExperience.length > 0 && (
          <section className="mt-9">
            <h2 className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.3em] text-black/40"><span className="h-px w-8 bg-[#c8a35a]" />Experience</h2>
            <div className="mt-6 space-y-7">
              {orderedExperience.map((item, index) => (
                <div key={`${item.company}-${item.role}-${index}`} className="grid gap-2 sm:grid-cols-[11rem_1fr] sm:gap-6">
                  <p className="pt-1 text-xs font-semibold text-[#c8a35a]">{dateLabel(item.start_date)} – {item.is_current ? 'Present' : dateLabel(item.end_date)}</p>
                  <div>
                    <h3 className="font-display text-lg font-bold">{item.role}</h3>
                    <p className="mt-0.5 text-sm font-semibold text-black/50">{item.company}{item.location ? ` · ${item.location}` : ''}</p>
                    {item.description && <p className="mt-2 text-sm leading-relaxed text-black/60">{item.description}</p>}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {orderedEducation.length > 0 && (
          <section className="mt-9">
            <h2 className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.3em] text-black/40"><span className="h-px w-8 bg-[#c8a35a]" />Education</h2>
            <div className="mt-6 space-y-5">
              {orderedEducation.map((item, index) => (
                <div key={`${item.institution}-${item.level}-${index}`} className="flex flex-wrap items-baseline justify-between gap-2 border-b border-black/8 pb-4">
                  <div>
                    <h3 className="font-display text-base font-bold">{item.level}{item.field_of_study ? ` · ${item.field_of_study}` : ''}</h3>
                    <p className="mt-0.5 text-sm text-black/55">{item.institution}</p>
                  </div>
                  <p className="text-sm font-semibold text-[#c8a35a]">{item.year_of_passing || ''}{item.grade_or_percentage ? ` · ${item.grade_or_percentage}` : ''}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {socialLinks.length > 0 && (
          <section className="mt-9">
            <h2 className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.3em] text-black/40"><span className="h-px w-8 bg-[#c8a35a]" />Links</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {socialLinks.map((link) => (
                <a key={`${link.platform}-${link.handle}`} href={buildUrl(link.platform as SocialPlatform, link.handle)} target="_blank" rel="noopener noreferrer" className="rounded-full border border-black/15 px-4 py-1.5 text-xs font-semibold text-black/70 transition-colors hover:border-[#c8a35a] hover:text-[#c8a35a]">{link.platform}</a>
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}

