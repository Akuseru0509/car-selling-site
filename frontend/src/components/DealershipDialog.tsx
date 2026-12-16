import type { RefObject } from 'react'
import Icon from './Icon'
export default function DealershipDialog({
  dealershipDialog,
}: {
  dealershipDialog: RefObject<HTMLDialogElement | null>
}) {
  return (
    <dialog
      ref={dealershipDialog}
      className="dealership-dialog"
      onClick={(event) => {
        if (event.target === event.currentTarget)
          dealershipDialog.current?.close()
      }}
      aria-labelledby="dialog-title"
    >
      <button
        className="dialog-close"
        aria-label="Close dealership selector"
        onClick={() => dealershipDialog.current?.close()}
      >
        <Icon name="close" />
      </button>
      <Icon className="section-icon" name="pin" />
      <h2 id="dialog-title">
        Your journey
        <br />
        starts locally.
      </h2>
      <p>
        Our dealership directory is coming soon. When locations are available,
        you’ll be able to explore models and arrange appointments nearby.
      </p>
      <button
        className="button button--primary"
        onClick={() => dealershipDialog.current?.close()}
      >
        Back to exploring
        <Icon name="arrow" />
      </button>
    </dialog>
  )
}
