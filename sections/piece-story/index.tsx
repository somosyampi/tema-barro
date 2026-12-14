import { OFFER_ID } from '@useyampi/store-components/lib/landing'
import { Prose } from '@useyampi/store-components/prose'
import { Block, Marked, Rich, type Props } from '../../src/shared'
import Image from '../../src/shims/image'

export default function PieceStory({ settings, model }: Props) {
  if (model.page !== 'product' && model.page !== 'landing') return null
  const { product } = model
  const photos = product.images.length > 1 ? product.images.slice(1, 4) : product.images.slice(0, 1)
  const captions = String(settings.captions ?? '').split('\n')
  const text = settings.description && product.description ? <Prose html={product.description} /> : <Rich value={settings.text} />

  return (
    <Block settings={settings} name="piece-story">
      <div className="story-grid wrap" data-count={photos.length}>
        <div className="story-copy">
          {settings.eyebrow && <p className="eyebrow">{settings.eyebrow}</p>}
          {settings.title && (
            <h2>
              <Marked text={settings.title} />
            </h2>
          )}
          {text}
          {settings.cta_label && (
            <a className="button" href={`#${OFFER_ID}`}>
              {settings.cta_label}
            </a>
          )}
        </div>
        {photos.length > 0 && (
          <ul className="story-photos">
            {photos.map((photo, index) => (
              <li key={photo.url}>
                <figure>
                  <span className="plate-photo">
                    <Image src={photo.url} alt="" fill sizes="(min-width: 900px) 26vw, 60vw" />
                  </span>
                  {captions[index]?.trim() && <figcaption>{captions[index].trim()}</figcaption>}
                </figure>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Block>
  )
}
