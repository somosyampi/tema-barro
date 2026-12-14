import { OFFER_ID } from '@useyampi/store-components/lib/landing'
import { Block, Icon, Intro, route, type Props, type Settings } from '../../src/shared'
import Link from '../../src/shims/link'

export default function Compare({ settings, store, model }: Props) {
  const rows = ((settings.rows as Settings[]) ?? []).filter((row) => row.label)
  if (!rows.length) return null
  const href = settings.cta_link ? route(settings.cta_link, store) : model.page === 'landing' || model.page === 'product' ? `#${OFFER_ID}` : route(null, store)

  return (
    <Block settings={settings} name="compare">
      <div className="wrap">
        <Intro settings={settings} />
        <div className="compare-sheet">
          <table className="compare-table">
            <thead>
              <tr>
                <td />
                <th scope="col" className="compare-ours">
                  {settings.ours || 'Feito no ateliê'}
                </th>
                <th scope="col">{settings.theirs || 'Feito em série'}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, index) => (
                <tr key={index}>
                  <th scope="row">{row.label}</th>
                  <td className="compare-ours">
                    <Icon name="check" />
                    {row.ours}
                  </td>
                  <td>
                    <span className="compare-no" aria-hidden="true" />
                    {row.theirs}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {settings.cta_label && (
          <p className="compare-action">
            <Link href={href} className="button">
              {settings.cta_label}
            </Link>
          </p>
        )}
      </div>
    </Block>
  )
}
