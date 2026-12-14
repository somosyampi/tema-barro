import { CartButton } from '@useyampi/store-components/cart'
import type { Category } from '@useyampi/store-components/lib/types'
import { SearchBox } from '@useyampi/store-components/search'
import { Icon, Seal, type Props } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

const CART_LABELS = { open_one: 'Abrir sacola, {count} item', open_other: 'Abrir sacola, {count} itens' }
const STYLES = ['notebook', 'seal', 'side']

function Panel({ category }: { category: Category }) {
  const children = category.children?.data ?? []
  if (!children.length) return null

  return (
    <div className="nav-panel">
      <ul data-long={children.length > 8 || undefined}>
        {children.map((child) => (
          <li key={child.id}>
            <Link href={`/categoria/${category.slug}/${child.slug}`}>{child.name}</Link>
          </li>
        ))}
      </ul>
      <Link href={`/categoria/${category.slug}`} className="more">
        Ver tudo em {category.name}
        <Icon name="arrow-right" />
      </Link>
    </div>
  )
}

export default function Header({ id, settings, store, model }: Props) {
  const global = model.settings
  const style = STYLES.includes(global.header_style) ? (global.header_style as string) : 'notebook'
  const promotions = settings.promotions !== false ? store.promotions : []
  const first = model.sections[0]
  const over = style !== 'side' && global.header_transparent && first?.type === 'hero' && first.settings.layout === 'note' && first.settings.full_width && first.settings.banners?.length > 0
  const logo = (
    <Link href="/" className="logo" data-image={store.logo_url ? '' : undefined}>
      {store.logo_url ? <Image src={store.logo_url} alt={store.name} fill sizes="260px" loading="eager" /> : store.name}
    </Link>
  )

  return (
    <header
      className="site-header"
      data-style={style}
      data-sticky={global.header_sticky !== false || undefined}
      data-over={over || undefined}
      data-mobile-menu={global.mobile_menu}
      data-divider={settings.divider || undefined}
    >
      <div className="header-bar wrap">
        <button className="icon-button menu-toggle" popoverTarget="menu" aria-label="Abrir menu">
          <Icon name="menu" />
        </button>
        <div className="brand">
          {logo}
          {style === 'side' && settings.tagline && <p className="tagline">{settings.tagline}</p>}
        </div>
        {style === 'seal' && settings.seal_text && (
          <Seal id={`${id}-selo`} text={settings.seal_text} className="seal header-seal">
            {store.name.slice(0, 1)}
          </Seal>
        )}
        <nav className="nav" aria-label="Principal">
          <ul>
            {store.categories.map((category) => (
              <li key={category.id}>
                <Link href={`/categoria/${category.slug}`}>
                  <span>{category.name}</span>
                  {category.children?.data.length ? <Icon name="chevron-down" /> : null}
                </Link>
                <Panel category={category} />
              </li>
            ))}
            {promotions.map((promotion) => (
              <li key={promotion.slug}>
                <Link href={`/promocao/${promotion.slug}`} className="nav-sale">
                  <span>{promotion.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="header-actions">
          <button className="icon-button search-toggle" popoverTarget="busca" aria-label="Buscar">
            <Icon name="search" />
            <span className="action-label">Buscar</span>
          </button>
          <CartButton labels={CART_LABELS} />
        </div>
      </div>

      <div id="busca" popover="auto" className="search-panel">
        <div className="wrap">
          <SearchBox
            endpoint={model.searchUrl}
            storeId={store.id}
            complete={settings.search_complete !== false}
            popular={settings.search_popular !== false}
            terms={settings.search_terms?.split('\n')}
            panel="busca"
            labels={{ ...(settings.search_placeholder && { placeholder: settings.search_placeholder }), ...(settings.search_title && { top: settings.search_title }) }}
          />
          <button className="icon-button" popoverTarget="busca" popoverTargetAction="hide" aria-label="Fechar busca">
            <Icon name="close" />
          </button>
        </div>
      </div>

      <nav id="menu" popover="auto" className="menu" aria-label="Menu">
        <div className="menu-head">
          <p className="menu-title">{store.name}</p>
          <button className="icon-button" popoverTarget="menu" popoverTargetAction="hide" aria-label="Fechar menu">
            <Icon name="close" />
          </button>
        </div>
        <ul className="menu-list">
          {store.categories.map((category) =>
            category.children?.data.length ? (
              <li key={category.id}>
                <details>
                  <summary>
                    {category.name}
                    <Icon name="chevron-down" />
                  </summary>
                  <ul>
                    <li>
                      <Link href={`/categoria/${category.slug}`}>Ver tudo</Link>
                    </li>
                    {category.children.data.map((child) => (
                      <li key={child.id}>
                        <Link href={`/categoria/${category.slug}/${child.slug}`}>{child.name}</Link>
                      </li>
                    ))}
                  </ul>
                </details>
              </li>
            ) : (
              <li key={category.id}>
                <Link href={`/categoria/${category.slug}`}>{category.name}</Link>
              </li>
            ),
          )}
          {promotions.map((promotion) => (
            <li key={promotion.slug}>
              <Link href={`/promocao/${promotion.slug}`} className="nav-sale">
                {promotion.name}
              </Link>
            </li>
          ))}
        </ul>
        {settings.pages !== false && store.pages.length > 0 && (
          <ul className="menu-pages">
            {store.pages.map((page) => (
              <li key={page.slug}>
                <Link href={`/atendimento/${page.slug}`}>{page.name}</Link>
              </li>
            ))}
          </ul>
        )}
      </nav>
    </header>
  )
}
