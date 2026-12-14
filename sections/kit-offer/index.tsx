import { LandingOffer } from '@useyampi/store-components/landing-offer'
import { Icon, type Props } from '../../src/shared'
import { PHOTO_SIZES, Plates, THUMB } from '../product-main'

const STYLES = ['card', 'collage', 'center']

export default function KitOffer({ settings, store, model }: Props) {
  if (model.page !== 'landing') return null
  const { name, images, prices, installments, variations, skus, flags, tiers, spend, kits, rated } = model.product
  const style = STYLES.includes(model.settings.lp_offer_style) ? (model.settings.lp_offer_style as string) : 'card'
  const collage = style === 'collage' && images.length > 1
  const trust = String(model.settings.lp_trust ?? '')
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .slice(0, 4)

  return (
    <div className="product-page landing-buy wrap" data-offer={style} data-gallery={collage ? 'collage' : 'film'} data-bar={model.settings.lp_mobile_bar === false ? undefined : ''}>
      {collage && <Plates product={{ name, images }} kind="collage" captions />}
      <LandingOffer
        settings={settings}
        product={{ name, images, prices, installments, variations, skus, flags, tiers, spend, kits, rated: rated && { ratings: rated.ratings } }}
        checkout={store.checkout}
        cashbacks={store.cashbacks}
        sizes={PHOTO_SIZES}
        thumb={THUMB}
        labels={{ addKit: 'Adicionar kit à sacola', lowStock_one: 'Última unidade deste lote', lowStock_other: 'Restam só {count} unidades deste lote' }}
      >
        {trust.length > 0 && (
          <ul className="product-trust">
            {trust.map((line) => (
              <li key={line}>
                <Icon name="check" />
                {line}
              </li>
            ))}
          </ul>
        )}
      </LandingOffer>
    </div>
  )
}
