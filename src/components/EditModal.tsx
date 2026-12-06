import type { Entry, NewEntry } from '../types'
import { EntryForm } from './EntryForm'
import { Modal } from './Modal'

interface EditModalProps {
  entry: Entry | null
  onClose: () => void
  onSave: (entry: Entry, data: NewEntry) => void
}

export function EditModal({ entry, onClose, onSave }: EditModalProps) {
  return (
    <Modal open={entry !== null} onClose={onClose} title="Edit this entry">
      {entry && (
        <>
          <p className="modal-lead">
            Correct anything below. Your dashboard totals, chart and smart alerts will update the
            moment you save.
          </p>
          <EntryForm
            key={entry.id}
            compact
            initial={{
              date: entry.date,
              activity: entry.activity,
              minutes: String(entry.minutes),
              energy: entry.energy,
              note: entry.note ?? '',
            }}
            submitLabel="Save changes"
            onSubmit={(data) => {
              onSave(entry, data)
              onClose()
            }}
          />
        </>
      )}
    </Modal>
  )
}
