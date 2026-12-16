import ModelExplorer from '../components/vehicles/ModelExplorer'

export default function ModelScreen() {
  return (
    <main id="main" className="catalog-page page-gutter" tabIndex={-1}>
      <div className="page-heading">
        <h1>
          Get to know
          <br />
          your next drive.
        </h1>
        <p>Explore model specifications, colors, and starting prices.</p>
      </div>
      <p className="catalog-notice">
        Concept catalog: all specifications and prices below are illustrative
        sample data. Confirm actual specifications, pricing, and availability
        with your dealership.
      </p>
      <ModelExplorer />
    </main>
  )
}
