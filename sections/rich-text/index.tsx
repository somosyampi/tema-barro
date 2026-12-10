import { Actions, Block, Marked, Rich, type Props } from '../../src/shared'

export default function RichTextSection({ settings, store }: Props) {
  return (
    <Block settings={settings} name="rich-text">
      <div className="rich-text-body wrap" data-align={settings.align} data-size={settings.size} data-paper={settings.paper || undefined}>
        {settings.eyebrow && <p className="eyebrow">{settings.eyebrow}</p>}
        {settings.title && (
          <h2>
            <Marked text={settings.title} />
          </h2>
        )}
        <Rich value={settings.text} />
        {settings.signature && <p className="signature">{settings.signature}</p>}
        <Actions settings={settings} store={store} />
      </div>
    </Block>
  )
}
