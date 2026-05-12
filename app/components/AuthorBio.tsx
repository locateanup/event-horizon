import { siteConfig } from '@/config/site'

const { author } = siteConfig

export default function AuthorBio() {
  return (
    <div className="flex items-start gap-4 p-5 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-secondary)] mt-12">
      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-teal-400 via-cyan-400 to-green-400 shrink-0 overflow-hidden">
        <img src={author.avatar} alt={author.name} className="w-full h-full object-cover" />
      </div>
      <div>
        <p className="font-semibold text-sm mb-1">{author.name}</p>
        <p className="text-xs text-[var(--color-text-secondary)] leading-relaxed mb-2">{author.bio}</p>
        <div className="flex gap-3">
          {author.youtube && (
            <a href={author.youtube} target="_blank" rel="noopener noreferrer" className="text-xs text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] transition-colors">YouTube</a>
          )}
          {author.x && (
            <a href={author.x} target="_blank" rel="noopener noreferrer" className="text-xs text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] transition-colors">X</a>
          )}
        </div>
      </div>
    </div>
  )
}
