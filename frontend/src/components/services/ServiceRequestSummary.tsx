import { vehicleModels } from '../../data/collection'
import type { ServiceRequestDraft } from '../../services/serviceRequests'

export default function ServiceRequestSummary({
  draft,
}: {
  draft: ServiceRequestDraft
}) {
  const model = vehicleModels.find((item) => item.id === draft.modelId)
  const details = [
    ['Service', draft.service === 'test-drive' ? 'Test drive' : 'Maintenance'],
    [
      'Vehicle',
      draft.service === 'test-drive'
        ? (model?.name ?? 'Not selected')
        : draft.vehicle,
    ],
    ['Location preference', draft.location],
    [
      'Preferred date',
      new Date(`${draft.preferredDate}T12:00:00`).toLocaleDateString(
        undefined,
        { dateStyle: 'long' },
      ),
    ],
    [
      'Preferred time',
      draft.preferredTime === 'morning' ? 'Morning' : 'Afternoon',
    ],
    ['Name', draft.name],
    ['Email', draft.email],
    ['Phone', draft.phone],
    ...(draft.notes ? [['Notes', draft.notes]] : []),
  ]
  return (
    <dl className="request-summary">
      {details.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  )
}
