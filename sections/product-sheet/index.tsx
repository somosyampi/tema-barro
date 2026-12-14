import { Specs } from '@useyampi/store-components/specs'
import { Block, Icon, Intro, Rich, type Props, type Settings } from '../../src/shared'

export default function ProductSheet({ settings, model }: Props) {
  if (model.page !== 'product' && model.page !== 'landing') return null
  const { specifications } = model.product
  const cards = ((settings.cards as Settings[]) ?? []).filter((card) => card.title)
  const specs = settings.specs !== false && (specifications || settings.specs_empty)
  if (!cards.length && !specs) return null

  return (
    <Block settings={settings} name="sheet">
      <div className="wrap">
        <Intro settings={settings} />
        <ul className="sheet" data-layout={settings.layout || 'cards'} data-count={cards.length + (specs ? 1 : 0)}>
          {specs && (
            <li className="sheet-card">
              <span className="sheet-icon">
                <Icon name="pen" />
              </span>
              <h3>{settings.specs_title || 'Medidas e detalhes'}</h3>
              {specifications ? <Specs html={specifications} /> : <p>{settings.specs_empty}</p>}
            </li>
          )}
          {cards.map((card, index) => (
            <li key={index} className="sheet-card">
              <span className="sheet-icon">
                <Icon name={card.icon || 'leaf'} />
              </span>
              <h3>{card.title}</h3>
              <Rich value={card.text} />
            </li>
          ))}
        </ul>
      </div>
    </Block>
  )
}
