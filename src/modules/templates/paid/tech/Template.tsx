import type { TemplateProps } from '@/core/types/template';
import { buildUrl, socialIconMap, type SocialPlatform } from '@/core/utils/social';

function dateLabel(value?: string | null) {
  if (!value) return '';
  return new Date(value).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

export default function TechTemplate({ profile, socialLinks, education, experience, level }: TemplateProps) {
  const orderedExperience = [...experience].sort((a, b) => (b.start_date ?? '').localeCompare(a.start_date ?? ''));
  const orderedEducation = [...education].sort((a, b) => (b.year_of_passing ?? 0) - (a.year_of_passing ?? 0));
  const compact = level === 'preview';

  return (
    <article className={`overflow-hidden bg-[#0b1120] text-slate-100 ${compact ? 'text-[9px]' : ''}`}>
      <header className="border-b border-emerald-400/20 bg-[#0b1120] px-6 py-9 sm:px-10">
        <div className="flex items-center gap-5">
          {profile.photo_url ? (
            <img src={profile.photo_url} alt="" className="h-20 w-20 rounded-lg object-cover ring-2 ring-emerald-400/60" />
          ) : (
            <div className="flex h-20 w-20 items-center justify-center rounded-lg bg-emerald-400/10 font-mono text-3xl font-bold text-emerald-400 ring-2 ring-emerald-400/40">{`<${profile.full_name?.charAt(0).toUpperCase() || 'B'} />`}</div>
          )}
          <div className="min-w-0">
            <p className="font-mono text-xs text-emerald-400">{'// personal profile'}</p>
            <h1 className="mt-1 font-display text-3xl font-bold leading-none text-white">{profile.full_name || 'Your name'}</h1>
            {profile.headline && <p className="mt-2 font-mono text-sm text-slate-400">{profile.headline}</p>}
          </div>
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          {profile.email && <span className="rounded bg-white/5 px-3 py-1 font-mono text-xs text-emerald-300">{profile.email}</span>}
          {profile.phone && <span className="rounded bg-white/5 px-3 py-1 font-mono text-xs text-emerald-300">{profile.phone}</span>}
          {(profile.city || profile.country) && <span className="rounded bg-white/5 px-3 py-1 font-mono text-xs text-emerald-300">{[profile.city, profile.country].filter(Boolean).join(', ')}</span>}
        </div>
      </header>

      <div className="space-y-8 px-6 py-8 sm:px-10">
        {profile.about && (
          <section>
            <h2 className="font-mono text-sm text-emerald-400"><span className="text-slate-500">{'> '}</span>about</h2>
            <p className="mt-3 leading-relaxed text-slate-300">{profile.about}</p>
          </section>
        )}

        {orderedExperience.length > 0 && (
          <section>
            <h2 className="font-mono text-sm text-emerald-400"><span className="text-slate-500">{'> '}</span>experience</h2>
            <div className="mt-4 space-y-1">
              {orderedExperience.map((item, index) => (
                <div key={`${item.company}-${item.role}-${index}`} className="rounded-lg px-4 py-3 transition-colors hover:bg-white/5">
                  <p className="font-mono text-xs text-slate-500"><span className="text-emerald-500">const</span> work{index + 1} = {'{'}</p>
                  <div className="ml-4 border-l border-white/10 py-1 pl-4">
                    <p className="font-mono text-sm text-white"><span className="text-sky-400">role</span>: <span className="text-emerald-300">"{item.role}"</span>,</p>
                    <p className="font-mono text-sm text-white"><span className="text-sky-400">company</span>: <span className="text-emerald-300">"{item.company}"</span>,</p>
                    {item.location && <p className="font-mono text-sm text-white"><span className="text-sky-400">location</span>: <span className="text-emerald-300">"{item.location}"</span>,</p>}
                    <p className="font-mono text-sm text-white"><span className="text-sky-400">period</span>: <span className="text-emerald-300">"{dateLabel(item.start_date)} – {item.is_current ? 'Present' : dateLabel(item.end_date)}"</span>,</p>
                    {item.description && <p className="mt-1 font-mono text-xs leading-relaxed text-slate-400"><span className="text-sky-400">summary</span>: "{item.description}"</p>}
                  </div>
                  <p className="font-mono text-xs text-slate-500">{'};'}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {orderedEducation.length > 0 && (
          <section>
            <h2 className="font-mono text-sm text-emerald-400"><span className="text-slate-500">{'> '}</span>education</h2>
            <div className="mt-4 space-y-3">
              {orderedEducation.map((item, index) => (
                <div key={`${item.institution}-${item.level}-${index}`} className="rounded-lg border border-white/10 bg-white/5 px-4 py-3">
                  <p className="font-mono text-sm font-bold text-white">{item.level}{item.field_of_study ? ` · ${item.field_of_study}` : ''}</p>
                  <p className="mt-0.5 font-mono text-xs text-slate-400">{item.institution} {item.year_of_passing ? `· ${item.year_of_passing}` : ''}{item.grade_or_percentage ? ` · ${item.grade_or_percentage}` : ''}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {socialLinks.length > 0 && (
          <section>
            <h2 className="font-mono text-sm text-emerald-400"><span className="text-slate-500">{'> '}</span>links</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {socialLinks.map((link) => {
                const Icon = socialIconMap[link.platform as SocialPlatform] ?? socialIconMap.Other;
                return (
                  <a key={`${link.platform}-${link.handle}`} href={buildUrl(link.platform as SocialPlatform, link.handle)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 font-mono text-xs text-slate-200 transition-colors hover:border-emerald-400/50 hover:text-emerald-300">
                    <Icon size={13} />{link.handle}
                  </a>
                );
              })}
            </div>
          </section>
        )}

        {profile.website && (
          <p className="font-mono text-xs text-slate-500"><a href={profile.website} target="_blank" rel="noopener noreferrer" className="text-emerald-400 underline underline-offset-4 hover:text-emerald-300">{profile.website.replace(/^https?:\/\//, '')}</a></p>
        )}
      </div>
    </article>
  );
}
