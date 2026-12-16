import { Link } from 'react-router'

export default function Footer() {
  return (
    <footer className="footer page-gutter">
      <Link className="wordmark" to="/">
        THE GARAGE
        <span className="wordmark-dot" />
      </Link>
      <p>A new perspective on the road.</p>
    </footer>
  )
}
