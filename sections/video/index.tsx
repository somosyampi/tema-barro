import { Video } from '@useyampi/store-components/video'
import { Block, Hint, Intro, type Props } from '../../src/shared'
import { Sketch } from '../../src/sketch'

export default function VideoSection({ settings, preview }: Props) {
  if (!settings.url && !preview) return null

  return (
    <Block settings={settings} name="video-block">
      <div className="wrap" data-width={settings.width}>
        <Intro settings={settings} center />
        <figure className="video-frame">
          {settings.url ? (
            <Video url={settings.url} title={settings.title ?? ''} sizes={settings.width === 'full' ? '100vw' : '(min-width: 1100px) 1040px, 100vw'} />
          ) : (
            <div className="video video-example">
              <Sketch name="vase" />
            </div>
          )}
          {settings.caption && <figcaption>{settings.caption}</figcaption>}
        </figure>
        {!settings.url && <Hint>Cole o endereço de um vídeo do YouTube no campo da seção.</Hint>}
      </div>
    </Block>
  )
}
