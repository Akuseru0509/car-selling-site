import { Link } from 'react-router'
import Icon from '../Icon'
export default function OwnershipSection() {
  return (
    <section className="ownership page-gutter">
      <article id="test-drive">
        <Icon className="section-icon" name="wheel" />
        <h2>
          Some things
          <br />
          you have to feel.
        </h2>
        <p>
          The seating position. The steering. The way it all comes together.
          Your next step is a test drive at your chosen dealership.
        </p>
        <Link className="text-link" to="/services?service=test-drive">
          Request a test drive
          <Icon name="arrow" />
        </Link>
      </article>
      <article id="service">
        <Icon className="section-icon" name="tune" />
        <h2>
          Here for the
          <br />
          road ahead.
        </h2>
        <p>
          From regular maintenance to a little extra care. Connect with your
          dealership for after-sales service, made around your vehicle.
        </p>
        <Link className="text-link" to="/services?service=maintenance">
          Request maintenance
          <Icon name="arrow" />
        </Link>
      </article>
    </section>
  )
}
