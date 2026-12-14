import { Flags } from '@useyampi/store-components/flags'
import type { CardProduct } from '@useyampi/store-components/lib/types'
import { Price } from '@useyampi/store-components/price'
import type { CollectionValue } from '@useyampi/storefront-core/model'
import { Terms } from '../../src/card'
import { Block, Hint, Intro, More, type Props } from '../../src/shared'
import { Sketch, SKETCHES } from '../../src/sketch'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

function Piece({ product, index, global }: { product: CardProduct; index: number; global: Props['model']['settings'] }) {
  const photo = product.images.data[0]
  const big = index === 0

  return (
    <li className="piece" data-big={big || undefined}>
      <Link href={`/produto/${product.slug}`}>
        <span className="piece-photo">
          {photo && <Image src={photo.url} alt="" fill sizes={big ? '(min-width: 900px) 46vw, 100vw' : '(min-width: 900px) 23vw, 50vw'} />}
          <Flags flags={product.flags?.data} />
        </span>
        <span className="piece-label">
          <span className="piece-number">nº {String(index + 1).padStart(2, '0')}</span>
          <span className="piece-name">{product.name}</span>
          <Price prices={product.prices.data} />
          {big && <Terms prices={product.prices.data} global={global} />}
        </span>
      </Link>
    </li>
  )
}

export default function Pieces({ settings, model, preview }: Props) {
  const collection = settings.collection as CollectionValue | null
  const products = (collection?.products ?? []).slice(0, 7)
  if (!products.length && !preview) return null

  return (
    <Block settings={settings} name="pieces">
      <div className="wrap">
        <Intro settings={settings} link={collection && settings.link_label && <More href={`/colecao/${collection.slug}`} label={settings.link_label} />} />
        <ul className="mosaic" data-layout={settings.layout} data-labels={settings.labels} data-count={products.length || 5}>
          {products.length
            ? products.map((product, index) => <Piece key={product.id} product={product} index={index} global={model.settings} />)
            : SKETCHES.slice(0, 5).map((name, index) => (
                <li key={name} className="piece" data-big={index === 0 || undefined}>
                  <span className="piece-photo">
                    <Sketch name={name} />
                  </span>
                  <span className="piece-label">
                    <span className="piece-number">nº {String(index + 1).padStart(2, '0')}</span>
                    <span className="piece-name">Nome da peça</span>
                  </span>
                </li>
              ))}
        </ul>
        {!products.length && <Hint>Escolha a coleção da semana para mostrar as peças dela.</Hint>}
      </div>
    </Block>
  )
}
