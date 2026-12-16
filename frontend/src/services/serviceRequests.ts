export type ServiceType = 'test-drive' | 'maintenance'

export interface ServiceRequestDraft {
  service: ServiceType
  name: string
  email: string
  phone: string
  location: string
  preferredDate: string
  preferredTime: string
  modelId: string
  vehicle: string
  notes: string
  consent: boolean
}

export interface ServiceRequestReceipt {
  reference: string
  createdAt: string
  status: 'mock'
}

export class ServiceRequestError extends Error {
  fields: Record<string, string>
  constructor(message: string, fields: Record<string, string> = {}) {
    super(message)
    this.fields = fields
  }
}

export async function submitMockServiceRequest(
  draft: ServiceRequestDraft,
): Promise<ServiceRequestReceipt> {
  const required = [
    'name',
    'email',
    'phone',
    'location',
    'preferredDate',
    'preferredTime',
  ] as const
  const fields = Object.fromEntries(
    required
      .filter((key) => !draft[key].trim())
      .map((key) => [key, 'This field is required.']),
  )
  if (draft.service === 'test-drive' && !draft.modelId)
    fields.modelId = 'Choose a model.'
  if (draft.service === 'maintenance' && !draft.vehicle.trim())
    fields.vehicle = 'Enter your vehicle details.'
  if (!draft.consent) fields.consent = 'Confirm that the details are correct.'
  if (Object.keys(fields).length)
    throw new ServiceRequestError(
      'Please check the highlighted details.',
      fields,
    )
  await new Promise((resolve) => window.setTimeout(resolve, 400))
  return {
    reference: `DEMO-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
    createdAt: new Date().toISOString(),
    status: 'mock',
  }
}
