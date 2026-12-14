import type { Banner } from '@useyampi/store-components/lib/home'
import type { CSSProperties, ReactNode } from 'react'
import { Actions, Art, exampleBanner, Icon, isFirst, Marked, Seal, type Props } from '../../src/shared'
import { Sketch } from '../../src/sketch'

const LAYOUTS = ['collage', 'frame', 'note', 'full']
const MIX = ['vase', 'cup', 'candle']

export default function Hero({ id, settings, store, model, preview }: Props) {
  const chosen: Banner[] = settings.banners ?? []
  const asked = LAYOUTS.includes(settings.layout) ? (settings.layout as string) : 'collage'
  const photoOnly = asked === 'note' || asked === 'full'
  const layout = photoOnly && !chosen.length && !preview ? 'collage' : asked
  const banners = photoOnly && !chosen.length ? [exampleBanner(-1)] : chosen
  const priority = isFirst(model, id)
  const first = store.categories[0]
  const buttons = { ...settings, cta_link: settings.cta_link || (first ? `/${first.slug}` : '/') }
  const points = String(settings.points ?? '')
    .split('\n')
    .map((point) => point.trim())
    .filter(Boolean)
    .slice(0, 3)
  const seal = settings.seal_text && (layout === 'collage' || layout === 'frame') && <Seal id={`${id}-selo`} text={settings.seal_text} className="seal hero-seal" />

  const text = layout !== 'full' && (
    <div className="hero-text">
      {settings.eyebrow && <p className="eyebrow">{settings.eyebrow}</p>}
      {settings.title && (
        <h2>
          <Marked text={settings.title} />
        </h2>
      )}
      {settings.text && <p className="lede">{settings.text}</p>}
      <Actions settings={buttons} store={store} />
      {points.length > 0 && (
        <ul className="hero-points">
          {points.map((point) => (
            <li key={point}>
              <Icon name="check" />
              {point}
            </li>
          ))}
        </ul>
      )}
    </div>
  )

  let media: ReactNode
  if (layout === 'collage') {
    const art = settings.art && settings.art !== 'mix' ? [settings.art as string] : MIX
    const pieces = banners.length
      ? banners.slice(0, 3).map((banner, index) => ({ key: banner.id, caption: banner.name, body: <Art banner={banner} store={store} sizes="(min-width: 900px) 26vw, 50vw" priority={priority && index === 0} portrait /> }))
      : art.map((name, index) => ({ key: name, caption: `nº ${String(index + 1).padStart(2, '0')}`, body: <Sketch name={name} /> }))
    media = (
      <div className="collage" data-count={pieces.length}>
        {pieces.map((piece) => (
          <figure key={piece.key} className="collage-piece">
            <span className="collage-photo">{piece.body}</span>
            {piece.caption && <figcaption>{piece.caption}</figcaption>}
          </figure>
        ))}
        {seal}
      </div>
    )
  } else if (layout === 'frame') {
    const banner = banners[0]
    media = (
      <div className="hero-frame">
        <span className="frame-shape">{banner ? <Art banner={banner} store={store} sizes="(min-width: 900px) 46vw, 92vw" priority={priority} portrait /> : <Sketch name={settings.art && settings.art !== 'mix' ? settings.art : 'vase'} />}</span>
        {seal}
      </div>
    )
  } else {
    media = (
      <div className="hero-media">
        {/* ponytail: sem troca automática, que pede JavaScript; as setas e os marcadores são os do navegador (::scroll-button), onde houver. */}
        <ul className="hero-slides rail" data-count={banners.length} tabIndex={banners.length > 1 ? 0 : undefined} aria-label={banners.length > 1 ? 'Banners' : undefined}>
          {banners.map((banner, index) => (
            <li key={banner.id}>
              <Art banner={banner} store={store} sizes="100vw" priority={priority && index === 0} link={layout === 'full'} />
            </li>
          ))}
        </ul>
      </div>
    )
  }

  return (
    <section
      className="hero"
      data-layout={layout}
      data-flip={settings.flip || undefined}
      data-height={settings.height}
      data-wide={(layout === 'note' || layout === 'full') && settings.full_width ? '' : undefined}
      data-scheme={layout === 'note' ? 'bg' : settings.scheme || 'bg'}
      style={{ '--shade': `${settings.overlay ?? 10}%` } as CSSProperties}
    >
      <div className="hero-inner">
        {text}
        {media}
      </div>
    </section>
  )
}
