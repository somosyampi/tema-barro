import { Reviews } from '@useyampi/store-components/reviews'
import { Hint, type Props } from '../../src/shared'

export default function KitReviews({ settings, model, preview }: Props) {
  if (model.page !== 'landing') return null
  const { rated } = model.product
  if (!rated?.ratings.total) return preview && <Hint>Este produto ainda não tem avaliações. A seção aparece quando ele tiver.</Hint>

  return (
    <div className="block feedback wrap" data-pad="m" data-reviews={model.settings.lp_reviews_style || 'notes'}>
      <Reviews {...rated} visible={settings.visible} labels={{ ...(settings.title && { title: settings.title }), more: 'Ler mais bilhetes' }} />
    </div>
  )
}
