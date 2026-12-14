import { LandingCountdown } from '@useyampi/store-components/landing-countdown'
import { Actions, Block, Marked, type Props } from '../../src/shared'
import { Sketch } from '../../src/sketch'

export default function Batch({ settings, store }: Props) {
  const countdown = settings.ends_at
    ? { mode: 'date' as const, ends_at: settings.ends_at, title: settings.countdown_title || 'O lote fecha em', ended: settings.ended, ended_text: settings.ended_text }
    : null

  return (
    <Block settings={settings} name="batch">
      <div className="batch-grid wrap" data-art={settings.art === 'none' ? undefined : ''}>
        {settings.art !== 'none' && (
          <span className="batch-art">
            <Sketch name={settings.art || 'candle'} />
          </span>
        )}
        <div className="batch-body">
          {settings.eyebrow && <p className="eyebrow">{settings.eyebrow}</p>}
          {settings.title && (
            <h2>
              <Marked text={settings.title} />
            </h2>
          )}
          {settings.text && <p className="lede">{settings.text}</p>}
          <Actions settings={settings} store={store} />
        </div>
        {countdown && (
          <div className="batch-clock">
            <LandingCountdown settings={countdown} />
          </div>
        )}
      </div>
    </Block>
  )
}
