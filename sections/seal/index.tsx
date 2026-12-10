import { Block, Icon, Marked, route, Seal, type Props } from '../../src/shared'
import Link from '../../src/shims/link'

export default function SealSection({ id, settings, store }: Props) {
  const points = String(settings.points ?? '')
    .split('\n')
    .map((point) => point.trim())
    .filter(Boolean)
    .slice(0, 4)

  return (
    <Block settings={settings} name="guarantee">
      <div className="guarantee-grid wrap" data-layout={settings.layout || 'side'}>
        <Seal id={`${id}-selo`} text={settings.seal_text || 'feito à mão'} className="seal guarantee-seal">
          <Icon name={settings.seal_icon || 'hand'} />
        </Seal>
        <div className="guarantee-body">
          {settings.eyebrow && <p className="eyebrow">{settings.eyebrow}</p>}
          {settings.title && (
            <h2>
              <Marked text={settings.title} />
            </h2>
          )}
          {settings.text && <p className="lede">{settings.text}</p>}
          {points.length > 0 && (
            <ul className="guarantee-points">
              {points.map((point) => (
                <li key={point}>
                  <Icon name="check" />
                  {point}
                </li>
              ))}
            </ul>
          )}
          {settings.cta_label && settings.cta_link && (
            <Link href={route(settings.cta_link, store)} className="more">
              {settings.cta_label}
              <Icon name="arrow-right" />
            </Link>
          )}
        </div>
      </div>
    </Block>
  )
}
