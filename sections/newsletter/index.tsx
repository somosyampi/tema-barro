import { whatsappUrl } from '@useyampi/store-components/topbar'
import { Block, Hint, Icon, Marked, route, type Props } from '../../src/shared'
import Link from '../../src/shims/link'

export default function Newsletter({ settings, store, preview }: Props) {
  // Sem link próprio, o botão leva ao WhatsApp da loja; sem os dois, não há para onde chamar e a seção some.
  const whatsapp = store.company.whatsapp?.number ? whatsappUrl(store.company.whatsapp) : null
  const href = settings.link ? route(settings.link, store) : whatsapp
  if (!href && !preview) return null
  const external = !!href && /^https?:/.test(href)

  return (
    <Block settings={settings} name="letters">
      <div className="letter wrap" data-layout={settings.layout || 'envelope'}>
        <div className="letter-paper">
          <span className="letter-stamp" aria-hidden="true">
            <Icon name="mail" />
          </span>
          <div className="letter-body">
            {settings.eyebrow && <p className="eyebrow">{settings.eyebrow}</p>}
            {settings.title && (
              <h2>
                <Marked text={settings.title} />
              </h2>
            )}
            {settings.text && <p className="lede">{settings.text}</p>}
          </div>
          {href && settings.cta_label && (
            <div className="letter-action">
              <Link href={href} className="button" {...(external && { target: '_blank', rel: 'noopener' })}>
                {settings.cta_label}
                <Icon name="arrow-right" />
              </Link>
              {settings.note && <p className="note">{settings.note}</p>}
            </div>
          )}
        </div>
      </div>
      {!href && <Hint>Coloque o link do botão: um formulário, um grupo do WhatsApp ou o perfil da loja.</Hint>}
    </Block>
  )
}
