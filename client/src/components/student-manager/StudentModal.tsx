import type { StudentModalProps } from './types'

const StudentModal = ({
  open,
  mode,
  formState,
  formErrors,
  onClose,
  onSubmit,
  onFieldChange,
  nameInputRef,
}: StudentModalProps) => {
  if (!open) {
    return null
  }

  return (
    <div className="student-modal" role="dialog" aria-modal="true">
      <form className="student-modal__content" onSubmit={onSubmit}>
        <header className="student-modal__header">
          <h2>{mode === 'add' ? 'Add Student' : 'Edit Student'}</h2>
        </header>

        <div className={`student-modal__field ${formErrors.name ? 'has-error' : ''}`}>
          <label htmlFor="student-name">Name</label>
          <input
            id="student-name"
            ref={nameInputRef}
            type="text"
            value={formState.name}
            onChange={(event) => onFieldChange('name', event.target.value)}
          />
          {formErrors.name && <span className="student-modal__error">{formErrors.name}</span>}
        </div>

        <div className={`student-modal__field ${formErrors.age ? 'has-error' : ''}`}>
          <label htmlFor="student-age">Age</label>
          <input
            id="student-age"
            type="number"
            min="1"
            value={formState.age}
            onChange={(event) => onFieldChange('age', event.target.value)}
          />
          {formErrors.age && <span className="student-modal__error">{formErrors.age}</span>}
        </div>

        <div className={`student-modal__field ${formErrors.grade ? 'has-error' : ''}`}>
          <label htmlFor="student-grade">Grade</label>
          <input
            id="student-grade"
            type="text"
            value={formState.grade}
            onChange={(event) => onFieldChange('grade', event.target.value)}
          />
          {formErrors.grade && <span className="student-modal__error">{formErrors.grade}</span>}
        </div>

        <footer className="student-modal__actions">
          <button type="button" className="student-modal__cancel" onClick={onClose}>
            CANCEL
          </button>
          <button type="submit" className="student-modal__submit">
            {mode === 'add' ? 'ADD' : 'SAVE'}
          </button>
        </footer>
      </form>
    </div>
  )
}

export default StudentModal
