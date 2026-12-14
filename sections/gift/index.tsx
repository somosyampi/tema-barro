import { OFFER_ID } from '@useyampi/store-components/lib/landing'
import { Block, Icon, Marked, Photo, route, type Props, type Settings } from '../../src/shared'
import { Sketch } from '../../src/sketch'
import Link from '../../src/shims/link'

export default function Gift({ settings, store, model }: Props) {
  const items = ((settings.items as Settings[]) ?? []).filter((item) => item.text)
  const landing = model.page === 'landing'
  const href = settings.cta_link ? route(settings.cta_link, store) : landing ? `#${OFFER_ID}` : route(null, store)

  return (
    <Block settings={settings} name="gift">
      <div className="gift-grid wrap" data-flip={settings.flip || undefined}>
        <div className="gift-media">
          <span className="gift-photo">{settings.image ? <Photo image={settings.image} sizes="(min-width: 900px) 42vw, 90vw" /> : <Sketch name="gift" />}</span>
          {settings.card_text && (
            <p className="gift-card" aria-hidden="true">
              {settings.card_text}
            </p>
          )}
        </div>
        <div className="gift-body">
          {settings.eyebrow && <p className="eyebrow">{settings.eyebrow}</p>}
          {settings.title && (
            <h2>
              <Marked text={settings.title} />
            </h2>
          )}
          {settings.text && <p className="lede">{settings.text}</p>}
          {items.length > 0 && (
            <ul className="gift-items">
              {items.map((item, index) => (
                <li key={index}>
                  <Icon name={item.icon || 'gift'} />
                  {item.text}
                </li>
              ))}
            </ul>
          )}
          {settings.cta_label && (
            <Link href={href} className="button">
              {settings.cta_label}
            </Link>
          )}
        </div>
      </div>
    </Block>
  )
}
