import { Flags } from '@useyampi/store-components/flags'
import { quickBuySku } from '@useyampi/store-components/lib/cart'
import { brl } from '@useyampi/store-components/lib/format'
import type { CardProduct } from '@useyampi/store-components/lib/types'
import { Price } from '@useyampi/store-components/price'
import { QuickBuy } from '@useyampi/store-components/quick-buy'
import { Rating } from '@useyampi/store-components/rating'
import type { Model } from '@useyampi/storefront-core/model'
import type { CSSProperties } from 'react'
import type { Settings } from './shared'
import { Sketch } from './sketch'
import Image from './shims/image'
import Link from './shims/link'

const LABELS = { add: 'Adicionar {name} à sacola' }

export const cardSizes = (columns = 4, mobile = 2) => `(min-width: 1000px) ${Math.round(100 / columns)}vw, (min-width: 700px) 34vw, ${Math.round(100 / mobile)}vw`

export function Terms({ prices, global }: { prices: CardProduct['prices']['data']; global: Settings }) {
  const pix = global.card_pix !== false && prices.pix && prices.pix.discount_percent > 0 ? prices.pix : null
  const installments = global.card_installments !== false ? prices.installments?.data?.text : undefined
  if (!pix && !installments) return null

  return (
    <p className="card-terms">
      {pix && (
        <span>
          <strong>{brl(pix.price)}</strong> no Pix
        </span>
      )}
      {installments && <span>{pix ? `ou ${installments}` : installments}</span>}
    </p>
  )
}

type CardProps = { product: CardProduct; global: Settings; sizes: string; eager?: boolean }

function Card({ product, global, sizes, eager = false }: CardProps) {
  const prices = product.prices.data
  const [photo, back] = product.images.data
  const quick = global.quick_buy !== false ? quickBuySku(product) : null
  const off = prices.has_promotion && prices.percent_discount >= 1

  return (
    <li className="card" data-soldout={product.blocked_sale || undefined}>
      <Link href={`/produto/${product.slug}`} className="card-link">
        <span className="card-media">
          {photo ? <Image src={photo.url} alt="" fill sizes={sizes} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} /> : <Sketch name="vase" />}
          {/* Fica com display: none até o hover: com loading="lazy", o navegador só a pede quando aparece. */}
          {back && global.card_hover !== false && <Image className="card-back" src={back.url} alt="" fill sizes={sizes} loading="lazy" />}
          <span className="card-badges">
            {off && <span className="badge badge-sale">−{Math.round(prices.percent_discount)}%</span>}
            <Flags flags={product.flags?.data} />
          </span>
          {product.blocked_sale && <span className="card-soldout">Esgotado</span>}
        </span>
        <span className="card-name">{product.name}</span>
        {product.total_approved_reviews ? <Rating value={product.rating} count={product.total_approved_reviews} /> : null}
      </Link>
      <div className="card-buy">
        <Price prices={prices} />
        {quick && <QuickBuy skuId={quick} name={product.name} labels={LABELS} />}
      </div>
      <Terms prices={prices} global={global} />
    </li>
  )
}

type GridProps = { products: CardProduct[]; model: Model; layout?: string; columns?: number; mobile?: number; eager?: number }

export function Products({ products, model, layout = 'grid', columns = 4, mobile = 2, eager = 0 }: GridProps) {
  const sizes = cardSizes(columns, mobile)
  const rail = layout === 'rail'
  const list = (
    <ul
      className={rail ? 'products rail' : 'products'}
      data-layout={layout}
      data-card={model.settings.card_style || 'frame'}
      style={{ '--cols': columns, '--cols-t': Math.min(columns, 3), '--cols-m': mobile } as CSSProperties}
      tabIndex={rail ? 0 : undefined}
      aria-label={rail ? 'Produtos' : undefined}
    >
      {products.map((product, index) => (
        <Card key={product.id} product={product} global={model.settings} sizes={sizes} eager={index < eager} />
      ))}
    </ul>
  )

  return rail ? <div className="rail-frame">{list}</div> : list
}

const EXAMPLES = ['vase', 'cup', 'candle', 'bowls', 'notebook', 'gift']

export function ExampleProducts({ model, count = 4, columns = 4 }: { model: Model; count?: number; columns?: number }) {
  return (
    <ul className="products" data-layout="grid" data-card={model.settings.card_style || 'frame'} style={{ '--cols': columns, '--cols-t': Math.min(columns, 3), '--cols-m': 2 } as CSSProperties}>
      {Array.from({ length: count }, (_, index) => (
        <li key={index} className="card">
          <span className="card-link">
            <span className="card-media">
              <Sketch name={EXAMPLES[index % EXAMPLES.length]} />
            </span>
            <span className="card-name">Nome da peça</span>
          </span>
          <div className="card-buy">
            <p className="price">
              <span>R$ 0,00</span>
            </p>
          </div>
        </li>
      ))}
    </ul>
  )
}
