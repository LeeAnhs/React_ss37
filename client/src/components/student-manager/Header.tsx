type HeaderProps = {
  onAddStudent: () => void
}

const StudentManagerHeader = ({ onAddStudent }: HeaderProps) => (
  <header className="student-manager__header">
    <div className="student-manager__heading">
      <span className="student-manager__icon" aria-hidden="true">
        🎓
      </span>
      <h1>Student Manager</h1>
    </div>
    <button className="student-manager__add-button" type="button" onClick={onAddStudent}>
      ADD STUDENT
    </button>
  </header>
)

export default StudentManagerHeader
