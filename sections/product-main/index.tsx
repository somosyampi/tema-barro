import { Accordion } from '@useyampi/store-components/accordion'
import { Crumbs } from '@useyampi/store-components/crumbs'
import { JsonLd } from '@useyampi/store-components/json-ld'
import { KitOffer } from '@useyampi/store-components/kit'
import { plain } from '@useyampi/store-components/lib/format'
import { OFFER_ID } from '@useyampi/store-components/lib/landing'
import { productSchema } from '@useyampi/store-components/lib/schema'
import { ProductView } from '@useyampi/store-components/product-view'
import { Prose } from '@useyampi/store-components/prose'
import { Specs } from '@useyampi/store-components/specs'
import { SpendTiers } from '@useyampi/store-components/spend-tiers'
import { Video } from '@useyampi/store-components/video'
import type { ProductPage } from '@useyampi/storefront-core/model'
import { Fragment, type CSSProperties, type ReactNode } from 'react'
import { Icon, Marked, Rich, type Props, type Settings } from '../../src/shared'
import Image from '../../src/shims/image'

export const PHOTO_SIZES = '(min-width: 1000px) 54vw, 100vw'
const PLATE_SIZES = '(min-width: 1000px) 50vw, 86vw'
const COLLAGE_SIZES = '(min-width: 1000px) 30vw, 86vw'
export const THUMB = { width: 72, height: 90 }

const LAYOUTS = ['editorial', 'columns', 'collage']
const GALLERIES = ['film', 'side', 'plates']

export const cashbackText = (text: string) => text.replaceAll('{percentual}', '{percent}%').replaceAll('{valor}', '{value}').replaceAll('{minimo}', '{min}')

export function Plates({ product, kind, captions }: { product: Pick<ProductPage, 'name' | 'images'>; kind: string; captions: boolean }) {
  const sizes = kind === 'collage' ? COLLAGE_SIZES : PLATE_SIZES
  // ponytail: as fotos são as do produto, não as da variação escolhida; para trocá-las, elas teriam de ir para a ProductView.
  return (
    <ul className="plates rail" data-kind={kind} data-count={Math.min(product.images.length, 9)} tabIndex={0} aria-label={`Fotos de ${product.name}`}>
      {product.images.slice(0, 9).map((image, index) => (
        <li key={image.url}>
          <figure>
            <span className="plate-photo">
              <Image src={image.url} alt={index ? '' : product.name} fill sizes={index ? sizes : PHOTO_SIZES} loading={index ? 'lazy' : 'eager'} fetchPriority={index ? undefined : 'high'} />
            </span>
            {captions && (
              <figcaption>
                <span>Fig. {index + 1}</span>
                {index === 0 && ` ${product.name}`}
              </figcaption>
            )}
          </figure>
        </li>
      ))}
    </ul>
  )
}

export function Notes({ settings }: { settings: Settings }) {
  const notes = [
    settings.unique_text && { icon: 'hand', title: settings.unique_title, text: settings.unique_text },
    settings.gift_text && { icon: 'gift', title: settings.gift_title, text: settings.gift_text },
  ].filter(Boolean) as { icon: string; title: string; text: string }[]
  if (!notes.length) return null

  return (
    <ul className="atelier-notes">
      {notes.map((note) => (
        <li key={note.icon}>
          <Icon name={note.icon} />
          <p>
            {note.title && <strong>{note.title}</strong>}
            {note.text}
          </p>
        </li>
      ))}
    </ul>
  )
}

export default function ProductMain({ id, settings, store, model }: Props) {
  if (model.page !== 'product') return null
  const { product, siteUrl } = model
  const layout = LAYOUTS.includes(model.settings.product_layout) ? (model.settings.product_layout as string) : 'editorial'
  const asked = GALLERIES.includes(model.settings.product_gallery) ? (model.settings.product_gallery as string) : 'film'
  const several = product.images.length > 1
  const gallery = layout === 'collage' ? (several ? 'collage' : 'film') : asked === 'plates' && !several ? 'film' : asked
  const plates = gallery === 'plates' || gallery === 'collage'
  const editorial = layout === 'editorial'
  const captions = settings.captions !== false
  const trust = ((settings.trust as Settings[]) ?? []).filter((item) => item.text)
  const shipping = settings.show_shipping && (
    <div className="prose">
      <Rich value={settings.shipping_text} />
      {store.pages.length > 0 && (
        <ul>
          {store.pages.map((page) => (
            <li key={page.slug}>
              <a href={`/atendimento/${page.slug}`}>{page.name}</a>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
  const details = [
    product.description && { id: 'descricao', title: 'Descrição', open: settings.description_open, body: <Prose html={product.description} /> },
    settings.show_specifications && product.specifications && { id: 'detalhes', title: 'Detalhes', open: false, body: <Specs html={product.specifications} /> },
    shipping && { id: 'entrega', title: settings.shipping_title || 'Entrega e trocas', open: false, body: shipping },
  ].filter(Boolean) as { id: string; title: string; open: boolean; body: ReactNode }[]
  const caption = captions && !plates ? ({ '--caption': JSON.stringify(`Fig. 1 — ${product.name}`) } as CSSProperties) : undefined

  return (
    <div className="product-page wrap" id={OFFER_ID} data-layout={layout} data-gallery={gallery} data-fit={settings.image_fit} data-tiers={settings.tiers_style} style={caption}>
      <JsonLd
        data={productSchema({
          id: product.id,
          name: product.name,
          url: `${siteUrl}/${product.slug}/p`,
          images: product.images,
          description: plain(product.description ?? '').slice(0, 5000) || undefined,
          brand: product.brand,
          category: product.trail.map((category) => category.name).join(' > ') || undefined,
          variations: product.variations,
          skus: product.skus,
          prices: product.prices,
          ratings: product.rated?.ratings,
          reviews: product.rated?.reviews,
        })}
      />
      {settings.show_breadcrumbs && <Crumbs trail={product.trail} current={product.name} siteUrl={siteUrl} />}

      {editorial && (
        // Fora do leitor de tela: ele já lê o h1 da ProductView, e um segundo título repetiria o nome.
        <header className="masthead" aria-hidden="true">
          {settings.show_brand && product.brand && <p className="eyebrow">{product.brand}</p>}
          <p className="masthead-title">{product.name}</p>
        </header>
      )}

      {plates && <Plates product={product} kind={gallery} captions={captions} />}

      <ProductView
        name={product.name}
        brand={settings.show_brand ? product.brand : undefined}
        images={product.images}
        prices={settings.show_installments ? product.prices : { ...product.prices, installments: undefined }}
        variations={product.variations}
        skus={product.skus}
        tiers={settings.show_tiers ? product.tiers : []}
        flags={product.flags}
        ratings={settings.show_ratings ? product.rated?.ratings : undefined}
        warranty={settings.show_warranty ? product.warranty : undefined}
        installments={settings.show_installments ? product.installments : undefined}
        cashbacks={settings.show_cashback ? store.cashbacks : []}
        cashbackFormat={settings.cashback_format}
        cashbackThreshold={settings.cashback_threshold}
        cashbackFrom={settings.cashback_from}
        lowStock={settings.low_stock}
        groups={product.groups}
        sizes={plates ? PLATE_SIZES : PHOTO_SIZES}
        thumb={THUMB}
        labels={{
          add: settings.add_label || 'Adicionar à sacola',
          lowStock_one: 'Última unidade deste lote',
          lowStock_other: 'Restam só {count} unidades deste lote',
          ...(settings.tiers_title && { tiers: settings.tiers_title }),
          ...(settings.cashback_text && { cashback: cashbackText(settings.cashback_text) }),
          ...(settings.cashback_from_text && { cashbackFrom: cashbackText(settings.cashback_from_text) }),
        }}
      >
        {trust.length > 0 && (
          <ul className="product-trust">
            {trust.map((item, index) => (
              <li key={index}>
                <Icon name={item.icon} />
                {item.text}
              </li>
            ))}
          </ul>
        )}
        <Notes settings={settings} />
        {settings.show_spend && product.spend && <SpendTiers tiers={product.spend} labels={{ ...(settings.spend_title && { title: settings.spend_title }), note: settings.spend_note }} />}
        {settings.show_kits &&
          product.kits.map((kit) => <KitOffer key={kit.id} kit={kit} labels={{ add: 'Adicionar kit à sacola', ...(settings.kits_title && { eyebrow: settings.kits_title }) }} />)}
        {settings.show_video && product.video && <Video url={product.video} title={`Vídeo de ${product.name}`} sizes={PHOTO_SIZES} />}
        {!editorial &&
          details.length > 0 &&
          (model.settings.product_info === 'tabs' ? (
            <div className="info-tabs">
              {details.map((detail, index) => (
                <Fragment key={detail.id}>
                  <input type="radio" name="informacoes" id={`info-${detail.id}`} defaultChecked={index === 0} />
                  <label htmlFor={`info-${detail.id}`}>{detail.title}</label>
                </Fragment>
              ))}
              {details.map((detail) => (
                <section key={detail.id}>
                  <h2>{detail.title}</h2>
                  {detail.body}
                </section>
              ))}
            </div>
          ) : (
            <div className="product-details">
              {details.map((detail) => (
                <Accordion key={detail.id} title={detail.title} open={detail.open}>
                  {detail.body}
                </Accordion>
              ))}
            </div>
          ))}
      </ProductView>

      {editorial && (product.description || (settings.show_specifications && product.specifications) || shipping) && (
        <section className="product-story" aria-labelledby={`${id}-historia`}>
          <header className="story-head">
            {settings.story_eyebrow && <p className="eyebrow">{settings.story_eyebrow}</p>}
            <h2 id={`${id}-historia`}>
              <Marked text={settings.story_title || product.name} />
            </h2>
          </header>
          {product.description && (
            <div className="story-text">
              <Prose html={product.description} />
            </div>
          )}
          <div className="story-side">
            {settings.show_specifications && product.specifications && (
              <section className="story-card">
                <h3>Detalhes</h3>
                <Specs html={product.specifications} />
              </section>
            )}
            {shipping && (
              <section className="story-card">
                <h3>{settings.shipping_title || 'Entrega e trocas'}</h3>
                {shipping}
              </section>
            )}
          </div>
        </section>
      )}
    </div>
  )
}
