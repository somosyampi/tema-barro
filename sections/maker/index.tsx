import { Block, Icon, Marked, Photo, Rich, route, type Props } from '../../src/shared'
import { Sketch } from '../../src/sketch'
import Link from '../../src/shims/link'

export default function Maker({ settings, store }: Props) {
  const facts = String(settings.facts ?? '')
    .split('\n')
    .map((fact) => fact.trim())
    .filter(Boolean)
    .slice(0, 4)

  return (
    <Block settings={settings} name="maker">
      <div className="maker-grid wrap" data-flip={settings.flip || undefined}>
        <figure className="maker-media" data-frame={settings.frame || 'taped'}>
          <span className="maker-photo">{settings.image ? <Photo image={settings.image} sizes="(min-width: 900px) 40vw, 90vw" /> : <Sketch name={settings.art || 'bowls'} />}</span>
          {settings.caption && <figcaption>{settings.caption}</figcaption>}
        </figure>
        <div className="maker-body">
          {settings.eyebrow && <p className="eyebrow">{settings.eyebrow}</p>}
          {settings.title && (
            <h2>
              <Marked text={settings.title} />
            </h2>
          )}
          <Rich value={settings.text} />
          {settings.signature && <p className="signature">{settings.signature}</p>}
          {facts.length > 0 && (
            <ul className="maker-facts">
              {facts.map((fact) => (
                <li key={fact}>{fact}</li>
              ))}
            </ul>
          )}
          {settings.cta_label && (
            <Link href={route(settings.cta_link, store)} className="more">
              {settings.cta_label}
              <Icon name="arrow-right" />
            </Link>
          )}
        </div>
      </div>
    </Block>
  )
}
