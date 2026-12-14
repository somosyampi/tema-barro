import { Rating } from '@useyampi/store-components/rating'
import type { ReviewValue } from '@useyampi/storefront-core/model'
import { Block, Intro, type Props, type Settings } from '../../src/shared'
import Link from '../../src/shims/link'

type Note = { rating: number; message: string; name: string; detail: string | null; product: { name: string; slug: string } | null }

const EXAMPLES: Note[] = [1, 2, 3].map(() => ({ rating: 5, message: 'O depoimento de quem comprou aparece aqui, escrito como um bilhete, com a nota que deu à peça.', name: 'Nome do cliente', detail: 'Cidade', product: null }))

export default function Notes({ settings, preview }: Props) {
  const written = ((settings.items as Settings[]) ?? []).filter((item) => item.quote).map((item): Note => ({ rating: Number(item.rating) || 0, message: item.quote, name: item.name || '', detail: item.detail, product: null }))
  const reviews = ((settings.reviews as ReviewValue[]) ?? []).map((review): Note => ({ rating: review.rating, message: review.message, name: review.name, detail: null, product: review.product }))
  const notes = [...reviews, ...written]
  const shown = notes.length || !preview ? notes : EXAMPLES
  if (!shown.length) return null
  const rail = settings.layout === 'rail'

  return (
    <Block settings={settings} name="notes">
      <div className="wrap">
        <Intro settings={settings} center={settings.align === 'center'} />
        <div className="rail-frame">
          <ul className={rail ? 'board rail' : 'board'} data-layout={settings.layout || 'board'} data-count={shown.length} tabIndex={rail ? 0 : undefined} aria-label={rail ? 'Depoimentos' : undefined}>
            {shown.map((note, index) => (
              <li key={index} className="note-card">
                {settings.stars !== false && note.rating > 0 && <Rating value={note.rating} />}
                <blockquote>{note.message}</blockquote>
                <p className="note-by">
                  <strong>{note.name}</strong>
                  {note.detail && <span>{note.detail}</span>}
                  {note.product && <Link href={`/produto/${note.product.slug}`}>{note.product.name}</Link>}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Block>
  )
}
