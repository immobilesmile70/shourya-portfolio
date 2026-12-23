import type { Project as Entry } from '../projects'

export function Project({
  entry,
  index,
  compact = false,
}: {
  entry: Entry
  index: number
  compact?: boolean
}) {
  return (
    <article className={compact ? 'listing' : 'feature'}>
      <a href={'/work/' + entry.slug + '/'}>
        <div className="mount">
          <div className="crop">
            <img
              src={entry.cover.src}
              width={entry.cover.width}
              height={entry.cover.height}
              alt={entry.cover.alt}
              loading={compact || index > 0 ? 'lazy' : 'eager'}
              decoding="async"
            />
          </div>
        </div>
        <div className="caption">
          <div className="label">
            <span>{String(index + 1).padStart(2, '0')}</span> {entry.category}
          </div>
          <h3>{entry.title}</h3>
          <p>{entry.summary}</p>
          <span className="read">
            Read case study <span className="diagonal" aria-hidden="true"></span>
          </span>
        </div>
      </a>
    </article>
  )
}
