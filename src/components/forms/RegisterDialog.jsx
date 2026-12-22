import { useId } from 'react'
import closeInk from '../../assets/svgs/close-ink.svg'
import { Modal } from '../common/Modal'
import { RegisterForm } from './RegisterForm'

// The register form inside a modal dialog. The form is only rendered while the dialog is open,
// so every time it opens it starts empty.
export function RegisterDialog({ open, onClose }) {
  const titleId = useId()

  return (
    <Modal open={open} onClose={onClose} labelledBy={titleId}>
      <div className="relative">
        <RegisterForm titleId={titleId} onDone={onClose} />
        <button
          type="button"
          onClick={onClose}
          aria-label="Close registration form"
          className="absolute top-4 right-4 inline-flex size-11 cursor-pointer items-center justify-center rounded-full border-[1.5px] border-ink/28 transition-colors duration-350 ease-soft hover:bg-sand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
        >
          <img src={closeInk} alt="" width="20" height="20" className="size-5" />
        </button>
      </div>
    </Modal>
  )
}
