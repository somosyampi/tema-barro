import type { CSSProperties } from 'react'
import { Block, route, type Props, type Settings } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

const EXAMPLES = ['Feira de design', 'Revista de casa', 'Mercado autoral', 'Guia de presentes'].map((name) => ({ name, image: null, link: null }))

export default function Logos({ settings, store, preview }: Props) {
  const items = ((settings.items as Settings[]) ?? []).filter((item) => item.image || item.name)
  const logos = items.length || !preview ? items : EXAMPLES
  if (!logos.length) return null
  const marquee = settings.layout === 'marquee'
  const list = (copy: boolean) => (
    <ul className="logo-list" aria-hidden={copy || undefined}>
      {logos.map((logo, index) => {
        const mark = logo.image ? <Image src={logo.image.url} alt={copy ? '' : logo.image.alt || logo.name || ''} width={240} height={120} sizes="240px" /> : <span className="logo-word">{logo.name}</span>
        return <li key={index}>{logo.link ? <Link href={route(logo.link, store)} tabIndex={copy ? -1 : undefined}>{mark}</Link> : mark}</li>
      })}
    </ul>
  )

  return (
    <Block settings={settings} name="logos">
      {settings.title && <h2 className="logos-title wrap">{settings.title}</h2>}
      {/* A segunda cópia emenda o fim da faixa no começo; quem ouve a página só ouve a primeira. */}
      <div className="logo-strip" data-layout={settings.layout} style={{ '--logo-h': `${settings.height ?? 36}px` } as CSSProperties}>
        {list(false)}
        {marquee && list(true)}
      </div>
      {marquee && (
        <label className="marquee-toggle">
          <input type="checkbox" />
          <span>Pausar a faixa</span>
        </label>
      )}
    </Block>
  )
}
