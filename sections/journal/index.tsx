import { Block, Icon, Intro, Photo, route, type Props, type Settings } from '../../src/shared'
import Link from '../../src/shims/link'

export default function Journal({ settings, store }: Props) {
  const entries = (settings.entries as Settings[]).filter((entry) => entry.title || entry.text)
  if (!entries.length) return null

  return (
    <Block settings={settings} name="journal">
      <div className="wrap">
        <Intro settings={settings} />
        <ol className="entries" data-layout={settings.layout} data-count={entries.length}>
          {entries.map((entry, index) => (
            <li key={index} className="entry" data-photo={entry.image ? '' : undefined}>
              {entry.image && (
                <span className="entry-photo">
                  <Photo image={entry.image} sizes="(min-width: 900px) 30vw, 90vw" />
                </span>
              )}
              <div className="entry-body">
                {entry.date && <p className="entry-date">{entry.date}</p>}
                {entry.title && <h3>{entry.title}</h3>}
                {entry.text && <p>{entry.text}</p>}
                {entry.link && (
                  <Link href={route(entry.link, store)} className="more">
                    {entry.link_label || 'Continuar lendo'}
                    <Icon name="arrow-right" />
                  </Link>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Block>
  )
}
