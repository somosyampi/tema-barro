import { Block, Icon, Intro, Photo, type Props, type Settings } from '../../src/shared'

export default function Process({ settings }: Props) {
  const steps = (settings.steps as Settings[]).filter((step) => step.title)
  if (!steps.length) return null
  const title = String(settings.title ?? '').replaceAll('{etapas}', String(steps.length))

  return (
    <Block settings={settings} name="process">
      <div className="wrap">
        <Intro settings={{ ...settings, title }} />
        <ol className="steps" data-layout={settings.layout} data-count={steps.length}>
          {steps.map((step, index) => (
            <li key={index} className="step">
              <span className="step-mark" data-photo={step.image ? '' : undefined}>
                {step.image ? <Photo image={step.image} sizes="160px" /> : <Icon name={step.icon || 'hand'} />}
                <span className="step-number">{index + 1}</span>
              </span>
              <div className="step-body">
                <h3>{step.title}</h3>
                {step.text && <p>{step.text}</p>}
                {settings.show_time !== false && step.time && (
                  <p className="step-time">
                    <Icon name="clock" />
                    {step.time}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Block>
  )
}
