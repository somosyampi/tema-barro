import { Actions, Block, isFirst, Marked, Photo, Rich, type Props } from '../../src/shared'
import { Sketch } from '../../src/sketch'

export default function ImageText({ id, settings, store, model }: Props) {
  return (
    <Block settings={settings} name="image-text">
      <div className="image-text-grid wrap" data-flip={settings.flip || undefined}>
        <figure className="image-text-media" data-frame={settings.frame || 'taped'} data-ratio={settings.ratio || 'portrait'}>
          <span className="image-text-photo">
            {settings.image ? <Photo image={settings.image} sizes="(min-width: 900px) 46vw, 92vw" priority={isFirst(model, id)} /> : <Sketch name={settings.art || 'vase'} />}
          </span>
          {settings.caption && <figcaption>{settings.caption}</figcaption>}
        </figure>
        <div className="image-text-body">
          {settings.eyebrow && <p className="eyebrow">{settings.eyebrow}</p>}
          {settings.title && (
            <h2>
              <Marked text={settings.title} />
            </h2>
          )}
          <Rich value={settings.text} />
          <Actions settings={settings} store={store} />
        </div>
      </div>
    </Block>
  )
}
