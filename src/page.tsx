import { CartProvider } from '@useyampi/store-components/cart'
import { CookieNotice } from '@useyampi/store-components/cookie-notice'
import type { Model, SectionModel } from '@useyampi/storefront-core/model'
import { sections as registry } from '@useyampi/storefront-core/sections'
import type { GroupKind } from '@useyampi/storefront-core/theme'
import { Icon, titleLeading, type Settings } from './shared'
import { Sketch } from './sketch'

const cartOptions = (settings: Settings) => ({
  variant: settings.cart_layout as string,
  labels: {
    title: (settings.cart_title as string) || 'Sua sacola',
    close: 'Fechar sacola',
    empty: 'Sua sacola está vazia.',
    failed: 'Não foi possível atualizar a sacola. Tente de novo.',
  },
  savings: { items: settings.cart_item_savings === true, total: settings.cart_savings === true },
  empty: {
    text: settings.cart_empty_text,
    action: settings.cart_empty_button ? { label: settings.cart_empty_button as string, href: (settings.cart_empty_link as string | null) || '/' } : undefined,
  },
})

function Section({ section, model }: { section: SectionModel; model: Model }) {
  const Own = registry[section.type]
  return Own ? <Own id={section.id} settings={section.settings} store={model.store} model={model} preview={model.preview === true} /> : null
}

function Sections({ model, sections = model.sections, group }: { model: Model; sections?: SectionModel[]; group?: GroupKind }) {
  return sections.map((section) => (
    // @ts-expect-error
    <yampi-section key={section.id} data-id={section.id} data-type={section.type} data-group={group}>
      <Section section={section} model={model} />
    </yampi-section>
  ))
}

export function PageSections({ model }: { model: Model }) {
  return (
    <CartProvider checkout={model.store.checkout} {...cartOptions(model.settings)}>
      <Sections model={model} />
    </CartProvider>
  )
}

function NotFound() {
  return (
    <div className="not-found wrap">
      <div className="not-found-art">
        <Sketch name="bowls" />
      </div>
      <div className="not-found-text">
        <p className="eyebrow">Erro 404</p>
        <h1>
          Esta página <em className="mark">não saiu do forno</em>
        </h1>
        <p className="lede">O endereço pode ter mudado, ou a peça esgotou e saiu do catálogo. Busque pelo que procura ou volte para o início.</p>
        <form action="/busca" role="search" className="not-found-search">
          <input type="search" name="q" placeholder="O que você procura?" aria-label="Buscar produtos" required minLength={2} />
          <button className="button" aria-label="Buscar">
            <Icon name="search" />
          </button>
        </form>
        <a href="/" className="more">
          Voltar para o início
          <Icon name="arrow-right" />
        </a>
      </div>
    </div>
  )
}

function Content({ model }: { model: Model }) {
  if (model.page === 'home')
    return (
      <>
        <h1 className="sr-only">{model.store.name}</h1>
        <Sections model={model} />
      </>
    )
  if (model.page === 'not-found') return <NotFound />
  return <Sections model={model} />
}

export function Page({ model }: { model: Model }) {
  const { store } = model

  return (
    <>
      <a className="skip" href="#conteudo">
        Pular para o conteúdo
      </a>
      <CartProvider checkout={store.checkout} {...cartOptions(model.settings)}>
        <Sections model={model} sections={model.groups?.header ?? []} group="header" />
        <main id="conteudo" data-width={model.settings.page_layout === 'full' ? 'full' : undefined} data-page={model.page} style={titleLeading(model.settings)}>
          <Content model={model} />
        </main>
        <Sections model={model} sections={model.groups?.footer ?? []} group="footer" />
      </CartProvider>
      {store.cookies && <CookieNotice href={`/atendimento/${store.cookies.slug}`} labels={{ accept: 'Combinado' }} />}
      <script type="module" src={__CLIENT_SCRIPT__} />
    </>
  )
}

declare const __CLIENT_SCRIPT__: string
