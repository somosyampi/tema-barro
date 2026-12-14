import { brl } from '@useyampi/store-components/lib/format'
import { OFFER_ID } from '@useyampi/store-components/lib/landing'
import { Price } from '@useyampi/store-components/price'
import type { CSSProperties } from 'react'
import type { Props } from '../../src/shared'
import Image from '../../src/shims/image'

export default function StickyBuy({ settings, model }: Props) {
  if (model.page !== 'product' && model.page !== 'landing') return null
  const { product } = model
  const { prices } = product
  const photo = product.images[0]
  const pix = settings.show_pix !== false && prices.pix && prices.pix.discount_percent > 0 ? prices.pix : null
  const installments = settings.show_installments !== false ? prices.installments?.data?.text : undefined

  return (
    <aside className="sticky-buy" aria-label="Comprar" style={{ '--sticky-at': `${Number(settings.offset) || 700}px` } as CSSProperties}>
      <div className="sticky-inner wrap">
        {photo && (
          <span className="sticky-photo">
            <Image src={photo.url} alt="" width={56} height={56} sizes="56px" />
          </span>
        )}
        <p className="sticky-name">
          <strong>{product.name}</strong>
          {settings.note && <span>{settings.note}</span>}
        </p>
        <div className="sticky-price">
          <Price prices={prices} />
          {pix ? <span>{brl(pix.price)} no Pix</span> : installments && <span>ou {installments}</span>}
        </div>
        <a className="button" href={`#${OFFER_ID}`}>
          {settings.button || 'Comprar'}
        </a>
      </div>
    </aside>
  )
}
