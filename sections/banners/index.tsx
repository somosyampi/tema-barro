import type { Banner } from '@useyampi/store-components/lib/home'
import { Art, Block, exampleBanner, Intro, isFirst, type Props } from '../../src/shared'

export default function Banners({ id, settings, store, model, preview }: Props) {
  const banners: Banner[] = (settings.banners?.length || !preview ? settings.banners ?? [] : [exampleBanner(-1), exampleBanner(-2)]).slice(0, 3)
  if (!banners.length) return null
  const sizes = banners.length === 1 ? '(min-width: 1300px) 1280px, 100vw' : `(min-width: 700px) ${Math.round(100 / banners.length)}vw, 100vw`

  return (
    <Block settings={settings} name="banners">
      <div className="wrap">
        <Intro settings={settings} />
        <ul
          className="banners-grid"
          data-count={banners.length}
          data-style={settings.style || 'frame'}
          data-mobile={settings.mobile}
          tabIndex={settings.mobile === 'rail' ? 0 : undefined}
          aria-label={settings.mobile === 'rail' ? 'Banners' : undefined}
        >
          {banners.map((banner, index) => (
            <li key={banner.id}>
              <figure>
                <span className="banner-photo">
                  <Art banner={banner} store={store} sizes={sizes} priority={isFirst(model, id) && index === 0} />
                </span>
                {settings.captions !== false && banner.name && <figcaption>{banner.name}</figcaption>}
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </Block>
  )
}
