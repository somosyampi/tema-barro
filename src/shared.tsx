import type { Banner } from '@useyampi/store-components/lib/home'
import type { RichText as RichValue } from '@useyampi/store-components/lib/rich-text'
import { toRoute } from '@useyampi/store-components/lib/routes'
import { Prose } from '@useyampi/store-components/prose'
import { RichText } from '@useyampi/store-components/rich-text'
import type { Model, Store } from '@useyampi/storefront-core/model'
import type { SectionProps } from '@useyampi/storefront-core/sections'
import type { CSSProperties, ReactNode } from 'react'
import { ICONS } from './icons'
import { getImageProps } from './shims/image'
import Link from './shims/link'

export type Settings = Record<string, any>
export type Props = SectionProps<Settings>

export const EXAMPLE_IMAGE = '/_yampi/tema/placeholder.svg'
export const exampleBanner = (id: number): Banner => ({ id, name: '', link: null, image_url: EXAMPLE_IMAGE, mobile_image_url: null, dimensions: null })

// A primeira seção da página é a que costuma ter o maior elemento da tela (LCP): só ela carrega a imagem sem esperar.
export const isFirst = (model: Model, id: string) => model.sections[0]?.id === id

export const route = (link: string | null | undefined, store: Store) => toRoute(link || '/', store.base_url)

export const safeId = (id: string) => id.replace(/[^\w-]/g, '')

// Entrelinha dos títulos por fonte: abaixo dela, o til e o circunflexo das maiúsculas (Ã, Ê) encostam na cedilha da linha de cima.
const LEADING: [string, number][] = [['Gelasio', 1.26], ['Georgia', 1.24], ['system-ui', 1.2], ['Alegreya Sans', 1.12], ['Alegreya', 1.15]]
export const titleLeading = (settings: Settings) => ({ '--title-lh': LEADING.find(([font]) => String(settings.font_heading ?? 'Alegreya').includes(font))?.[1] ?? 1.24 }) as CSSProperties

export function Hint({ children }: { children: ReactNode }) {
  return <p className="hint">{children}</p>
}

export function Icon({ name, className = 'icon' }: { name: string; className?: string }) {
  const d = ICONS[name]
  if (!d) return null

  return (
    <svg className={className} viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  )
}

export function Rich({ value }: { value: string | RichValue | null }) {
  if (!value?.length) return null
  return typeof value === 'string' ? <Prose html={value} /> : <RichText value={value} />
}

export function Marked({ text }: { text: string | null | undefined }) {
  const parts = String(text ?? '').split('*')
  if (parts.length < 3 || parts.length % 2 === 0) return <>{text}</>
  return <>{parts.map((part, index) => (index % 2 && part ? <em key={index} className="mark">{part}</em> : part))}</>
}

export const ownColors = (settings: Settings) => ({ '--bg': settings.background ?? undefined, '--fg': settings.color ?? undefined }) as CSSProperties

export function Block({ settings, name, children, label }: { settings: Settings; name: string; children: ReactNode; label?: string }) {
  const scheme = settings.scheme || 'bg'
  return (
    <section
      className={`block ${name}`}
      data-scheme={scheme}
      data-pad={settings.padding || 'm'}
      data-edge={scheme !== 'bg' && settings.edge && settings.edge !== 'none' ? settings.edge : undefined}
      style={ownColors(settings)}
      aria-label={label}
    >
      {children}
    </section>
  )
}

export function Intro({ settings, link, center }: { settings: Settings; link?: ReactNode; center?: boolean }) {
  const { eyebrow, title, text } = settings
  if (!eyebrow && !title && !text && !link) return null

  return (
    <header className="intro" data-align={center || settings.align === 'center' ? 'center' : undefined}>
      <div className="intro-text">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        {title && (
          <h2>
            <Marked text={title} />
          </h2>
        )}
        {typeof text === 'string' ? text && <p className="lede">{text}</p> : <Rich value={text} />}
      </div>
      {link}
    </header>
  )
}

export function More({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} className="more">
      {label}
      <Icon name="arrow-right" />
    </Link>
  )
}

export function Actions({ settings, store }: { settings: Settings; store: Store }) {
  const buttons = [
    { label: settings.cta_label, link: settings.cta_link, className: 'button' },
    { label: settings.cta2_label, link: settings.cta2_link, className: 'more' },
  ].filter((button) => button.label)
  if (!buttons.length) return null

  return (
    <div className="actions">
      {buttons.map((button) => (
        <Link key={button.className} href={route(button.link, store)} className={button.className}>
          {button.label}
          {button.className === 'more' && <Icon name="arrow-right" />}
        </Link>
      ))}
    </div>
  )
}

export function Seal({ id, text, children, className = 'seal' }: { id: string; text: string; children?: ReactNode; className?: string }) {
  const words = String(text ?? '')
    .trim()
    .replace(/[·•\s]+$/, '')
  if (!words) return null
  const ring = words.length < 22 ? `${words} · ${words} · ` : `${words} · `
  const path = `selo-${safeId(id)}`

  return (
    <span className={className} aria-hidden="true">
      <svg viewBox="0 0 120 120" width="120" height="120">
        <defs>
          <path id={path} d="M60 60m-43 0a43 43 0 1 1 86 0a43 43 0 1 1-86 0" />
        </defs>
        <circle className="seal-rim" cx="60" cy="60" r="57" />
        <circle className="seal-ring" cx="60" cy="60" r="34" />
        <text className="seal-text">
          <textPath href={`#${path}`} textLength="268" lengthAdjust="spacing">
            {ring}
          </textPath>
        </text>
      </svg>
      {children && <span className="seal-center">{children}</span>}
    </span>
  )
}

const PORTRAIT = { width: 800, height: 1000 }
const WIDE = { width: 1440, height: 640 }

const size = (banner: Banner, art: 'desktop' | 'mobile', fallback: { width: number; height: number }) => ({
  width: Math.round(Number(banner.dimensions?.[art].width)) || fallback.width,
  height: Math.round(Number(banner.dimensions?.[art].height)) || fallback.height,
})

type ArtProps = { banner: Banner; store: Store; sizes: string; priority?: boolean; className?: string; link?: boolean; portrait?: boolean }

export function Art({ banner, store, sizes, priority = false, className, link = true, portrait = false }: ArtProps) {
  const common = { alt: banner.name, sizes, loading: priority ? 'eager' : 'lazy', fetchPriority: priority ? 'high' : undefined } as const
  const desktop = getImageProps({ ...common, src: banner.image_url, ...size(banner, 'desktop', portrait ? PORTRAIT : WIDE) }).props
  const mobile = banner.mobile_image_url && getImageProps({ ...common, src: banner.mobile_image_url, ...size(banner, 'mobile', PORTRAIT) }).props

  const picture = (
    <picture className={className}>
      {mobile && <source media="(max-width: 699px)" srcSet={mobile.srcSet ?? mobile.src} sizes={sizes} width={mobile.width} height={mobile.height} />}
      <img {...desktop} />
    </picture>
  )

  return link && banner.link ? <Link href={route(banner.link, store)}>{picture}</Link> : picture
}

export function Photo({ image, sizes, priority = false }: { image: { url: string; alt?: string }; sizes: string; priority?: boolean }) {
  const { props } = getImageProps({ src: image.url, alt: image.alt ?? '', sizes, width: 800, height: 1000, loading: priority ? 'eager' : 'lazy', fetchPriority: priority ? 'high' : undefined })
  return <img {...props} />
}
