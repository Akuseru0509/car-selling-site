import { useEffect, useRef, useState } from 'react'
import { Outlet, useLocation } from 'react-router'
import Header from '../Header'
import Footer from '../Footer'
import DealershipDialog from '../DealershipDialog'

export interface SiteContext {
  onSelectDealership: () => void
}

export default function SiteLayout() {
  const { pathname } = useLocation()
  const isLanding = pathname === '/'
  const [menuOpen, setMenuOpen] = useState(false)
  const dealershipDialog = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    dealershipDialog.current?.close()
    document.title =
      pathname === '/models'
        ? 'Explore our models — The Garage'
        : pathname === '/services'
          ? 'Services — The Garage'
          : 'The Garage — Your next chapter starts here'
  }, [pathname])

  function onSelectDealership() {
    dealershipDialog.current?.showModal()
  }

  return (
    <div className={`site ${isLanding ? 'site--landing' : 'site--page'}`}>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header
        menuOpen={menuOpen}
        onMenuChange={setMenuOpen}
        onSelectDealership={onSelectDealership}
        variant={isLanding ? 'overlay' : 'page'}
      />
      <Outlet context={{ onSelectDealership } satisfies SiteContext} />
      <Footer />
      <DealershipDialog dealershipDialog={dealershipDialog} />
    </div>
  )
}
