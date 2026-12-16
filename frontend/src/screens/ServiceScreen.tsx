import { useSearchParams } from 'react-router'
import { vehicleModels } from '../data/collection'
import ServiceRequestForm from '../components/services/ServiceRequestForm'

export default function ServiceScreen() {
  const [params] = useSearchParams()
  const initialModel =
    vehicleModels.find((model) => model.id === params.get('model'))?.id ?? ''
  const initialService =
    params.get('service') === 'maintenance' ? 'maintenance' : 'test-drive'
  return (
    <main id="main" className="service-page page-gutter" tabIndex={-1}>
      <div className="service-intro page-heading">
        <h1>
          Your next visit,
          <br />
          on your terms.
        </h1>
        <p>
          Preview a test-drive or maintenance request. This frontend demo lets
          you explore the form without sending any information.
        </p>
        <div className="service-expectations">
          <h2>A few details. A clear next step.</h2>
          <p>
            Choose a service, enter a preferred location and time, then review
            the demo request.
          </p>
          <p>
            Test drives and maintenance both begin here. No account required.
          </p>
        </div>
      </div>
      <ServiceRequestForm
        key={`${initialService}:${initialModel}`}
        initialService={initialService}
        initialModel={initialModel}
      />
    </main>
  )
}
