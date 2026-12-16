import { Link, NavLink } from 'react-router'
import Icon from './Icon'
export default function Header({
  menuOpen,
  onMenuChange,
  onSelectDealership,
  variant = 'overlay',
}: {
  menuOpen: boolean
  onMenuChange: (open: boolean) => void
  onSelectDealership: () => void
  variant?: 'overlay' | 'page'
}) {
  return (
    <header
      className={`header page-gutter ${variant === 'page' ? 'header--page' : ''}`}
    >
      <Link
        className="wordmark"
        to="/"
        aria-label="The Garage home"
        onClick={() => onMenuChange(false)}
      >
        THE GARAGE
        <span className="wordmark-dot" />
      </Link>
      <nav
        className={`navigation ${menuOpen ? 'navigation--open' : ''}`}
        aria-label="Main navigation"
      >
        <NavLink to="/models" onClick={() => onMenuChange(false)}>
          Explore our models
        </NavLink>
        <NavLink to="/services" onClick={() => onMenuChange(false)}>
          Services
        </NavLink>
      </nav>
      <button
        className="dealership-button"
        aria-label="Select dealership"
        onClick={onSelectDealership}
      >
        <Icon name="pin" />
        <span>Select dealership</span>
        <span className="chevron" />
      </button>
      <button
        className="menu-button"
        aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
        aria-expanded={menuOpen}
        onClick={() => onMenuChange(!menuOpen)}
      >
        <Icon name={menuOpen ? 'close' : 'menu'} />
      </button>
    </header>
  )
}
