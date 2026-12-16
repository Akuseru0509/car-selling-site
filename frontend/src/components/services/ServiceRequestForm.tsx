import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { vehicleModels } from '../../data/collection'
import {
  ServiceRequestError,
  submitMockServiceRequest,
} from '../../services/serviceRequests'
import type {
  ServiceRequestDraft,
  ServiceRequestReceipt,
  ServiceType,
} from '../../services/serviceRequests'
import ServiceRequestSummary from './ServiceRequestSummary'

export default function ServiceRequestForm({
  initialService,
  initialModel,
}: {
  initialService: ServiceType
  initialModel: string
}) {
  const [draft, setDraft] = useState<ServiceRequestDraft>({
    service: initialService,
    name: '',
    email: '',
    phone: '',
    location: '',
    preferredDate: '',
    preferredTime: '',
    modelId: initialModel,
    vehicle: '',
    notes: '',
    consent: false,
  })
  const [step, setStep] = useState<'details' | 'review' | 'complete'>('details')
  const [pending, setPending] = useState(false)
  const [error, setError] = useState('')
  const [fields, setFields] = useState<Record<string, string>>({})
  const [receipt, setReceipt] = useState<ServiceRequestReceipt | null>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const errorSummary = useRef<HTMLDivElement>(null)
  const today = new Date()
  const minDate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`

  useEffect(() => {
    heading.current?.focus({ preventScroll: true })
  }, [step])
  useEffect(() => {
    if (error) errorSummary.current?.focus()
  }, [error])

  function update<K extends keyof ServiceRequestDraft>(
    key: K,
    value: ServiceRequestDraft[K],
  ) {
    setDraft((previous) => ({ ...previous, [key]: value }))
    setFields((previous) => ({ ...previous, [key]: '' }))
  }

  async function sendRequest() {
    if (pending) return
    setPending(true)
    setError('')
    try {
      const preview = await submitMockServiceRequest(draft)
      setReceipt(preview)
      setStep('complete')
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : 'Please try again.')
      if (
        failure instanceof ServiceRequestError &&
        Object.keys(failure.fields).length
      ) {
        setFields(failure.fields)
        setStep('details')
      }
    } finally {
      setPending(false)
    }
  }

  if (step === 'complete' && receipt)
    return (
      <section className="request-panel" aria-labelledby="request-heading">
        <h2 ref={heading} tabIndex={-1} id="request-heading">
          Demo request complete.
        </h2>
        <p>
          This is a frontend preview. No request has been sent to a dealership
          or saved.
        </p>
        <div className="request-reference">
          <span>Demo reference</span>
          <strong>{receipt.reference}</strong>
        </div>
        <ServiceRequestSummary draft={draft} />
        <Link className="button button--primary" to="/">
          Return to the homepage
        </Link>
      </section>
    )

  return (
    <section className="request-panel" aria-labelledby="request-heading">
      <div className="request-steps" aria-label="Request progress">
        <span aria-current={step === 'details' ? 'step' : undefined}>
          1. Your details
        </span>
        <span aria-current={step === 'review' ? 'step' : undefined}>
          2. Review & preview
        </span>
      </div>
      <h2 ref={heading} tabIndex={-1} id="request-heading">
        {step === 'details' ? 'Plan your visit.' : 'Everything look right?'}
      </h2>
      {error && (
        <div
          className="form-error-summary"
          role="alert"
          ref={errorSummary}
          tabIndex={-1}
        >
          <p>{error}</p>
          {Object.values(fields).filter(Boolean).length > 0 && (
            <ul>
              {Object.entries(fields)
                .filter(([, message]) => message)
                .map(([field, message]) => (
                  <li key={field}>
                    <a href={`#request-${field}`}>{message}</a>
                  </li>
                ))}
            </ul>
          )}
        </div>
      )}
      {step === 'review' ? (
        <>
          <ServiceRequestSummary draft={draft} />
          <p className="form-help">
            This is a mock request preview. No information will be sent or
            saved, and no appointment will be booked.
          </p>
          <div className="request-actions">
            <button
              type="button"
              className="button button--secondary"
              disabled={pending}
              onClick={() => {
                setError('')
                setStep('details')
              }}
            >
              Edit details
            </button>
            <button
              type="button"
              className="button button--primary"
              disabled={pending}
              onClick={sendRequest}
            >
              {pending ? 'Creating preview…' : 'Complete demo request'}
            </button>
          </div>
        </>
      ) : (
        <form
          className="service-form"
          onSubmit={(event) => {
            event.preventDefault()
            setError('')
            setStep('review')
          }}
        >
          <fieldset className="service-types">
            <legend>What can we help with?</legend>
            {(['test-drive', 'maintenance'] as const).map((service) => (
              <label key={service}>
                <input
                  type="radio"
                  name="service"
                  value={service}
                  checked={draft.service === service}
                  onChange={() => update('service', service)}
                />
                {service === 'test-drive' ? 'Test drive' : 'Maintenance'}
              </label>
            ))}
          </fieldset>
          {draft.service === 'test-drive' ? (
            <div className="form-field">
              <label htmlFor="request-modelId">Model</label>
              <select
                id="request-modelId"
                required
                value={draft.modelId}
                onChange={(event) => update('modelId', event.target.value)}
                aria-invalid={!!fields.modelId}
              >
                <option value="">Choose a model</option>
                {vehicleModels.map((model) => (
                  <option key={model.id} value={model.id}>
                    {model.name} · {model.type}
                  </option>
                ))}
              </select>
              <span className="form-help">
                Concept models are shown for this demo catalog.
              </span>
            </div>
          ) : (
            <div className="form-field">
              <label htmlFor="request-vehicle">Your vehicle</label>
              <input
                id="request-vehicle"
                required
                minLength={3}
                maxLength={160}
                placeholder="Make, model, and year"
                value={draft.vehicle}
                onChange={(event) => update('vehicle', event.target.value)}
                aria-invalid={!!fields.vehicle}
              />
            </div>
          )}
          <div className="form-field">
            <label htmlFor="request-location">
              Preferred dealership or city
            </label>
            <input
              id="request-location"
              required
              minLength={2}
              maxLength={160}
              autoComplete="address-level2"
              value={draft.location}
              onChange={(event) => update('location', event.target.value)}
              aria-invalid={!!fields.location}
            />
            <span className="form-help">
              Tell us where you would like your visit to take place.
            </span>
          </div>
          <div className="form-row">
            <div className="form-field">
              <label htmlFor="request-preferredDate">Preferred date</label>
              <input
                id="request-preferredDate"
                type="date"
                required
                min={minDate}
                value={draft.preferredDate}
                onChange={(event) =>
                  update('preferredDate', event.target.value)
                }
                aria-invalid={!!fields.preferredDate}
              />
            </div>
            <div className="form-field">
              <label htmlFor="request-preferredTime">Preferred time</label>
              <select
                id="request-preferredTime"
                required
                value={draft.preferredTime}
                onChange={(event) =>
                  update('preferredTime', event.target.value)
                }
                aria-invalid={!!fields.preferredTime}
              >
                <option value="">Choose a time</option>
                <option value="morning">Morning</option>
                <option value="afternoon">Afternoon</option>
              </select>
            </div>
          </div>
          <div className="form-field">
            <label htmlFor="request-name">Full name</label>
            <input
              id="request-name"
              autoComplete="name"
              required
              minLength={2}
              maxLength={100}
              value={draft.name}
              onChange={(event) => update('name', event.target.value)}
              aria-invalid={!!fields.name}
            />
          </div>
          <div className="form-row">
            <div className="form-field">
              <label htmlFor="request-email">Email</label>
              <input
                id="request-email"
                type="email"
                autoComplete="email"
                required
                maxLength={254}
                value={draft.email}
                onChange={(event) => update('email', event.target.value)}
                aria-invalid={!!fields.email}
              />
            </div>
            <div className="form-field">
              <label htmlFor="request-phone">Phone</label>
              <input
                id="request-phone"
                type="tel"
                autoComplete="tel"
                required
                pattern="[+0-9 .\-]{7,25}"
                minLength={7}
                maxLength={25}
                title="Enter a phone number with at least 7 digits"
                value={draft.phone}
                onChange={(event) => update('phone', event.target.value)}
                aria-invalid={!!fields.phone}
              />
            </div>
          </div>
          <div className="form-field">
            <label htmlFor="request-notes">
              Anything else? <span>(optional)</span>
            </label>
            <textarea
              id="request-notes"
              rows={3}
              maxLength={2000}
              placeholder={
                draft.service === 'maintenance'
                  ? 'Tell us what needs attention.'
                  : 'Questions or accessibility needs for your visit.'
              }
              value={draft.notes}
              onChange={(event) => update('notes', event.target.value)}
            />
          </div>
          <label className="consent-field">
            <input
              id="request-consent"
              type="checkbox"
              required
              checked={draft.consent}
              onChange={(event) => update('consent', event.target.checked)}
            />
            <span>I have checked the details for this demo request.</span>
          </label>
          <p className="form-help">
            Frontend demo only. This form does not send or save a service
            request.
          </p>
          <button className="button button--primary" type="submit">
            Review request
          </button>
        </form>
      )}
    </section>
  )
}
