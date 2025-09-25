import { type FormEvent, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { Student } from '../../interface/student'
import {
  createStudent,
  deleteStudent,
  fetchStudents,
  updateStudent,
  type StudentPayload,
} from '../../apis/studentApi'
import LoadingOverlay from './LoadingOverlay'
import ErrorBanner from './ErrorBanner'
import StudentManagerHeader from './Header'
import StudentToolbar from './Toolbar'
import StudentList from './StudentList'
import StudentModal from './StudentModal'
import type { FormErrors, FormState, ModalMode, SortOption } from './types'
import '../../style/studentManager.css'

const initialFormState: FormState = {
  name: '',
  age: '',
  grade: '',
}

const emptyFormErrors: FormErrors = {
  name: '',
  age: '',
  grade: '',
}

const StudentManager = () => {
  const [students, setStudents] = useState<Student[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [gradeFilter, setGradeFilter] = useState('all')
  const [sortOption, setSortOption] = useState<SortOption>('name-asc')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [modalMode, setModalMode] = useState<ModalMode>('add')
  const [activeStudentId, setActiveStudentId] = useState<number | null>(null)
  const [formState, setFormState] = useState<FormState>(initialFormState)
  const [formErrors, setFormErrors] = useState<FormErrors>(emptyFormErrors)

  const nameInputRef = useRef<HTMLInputElement | null>(null)

  const loadStudents = useCallback(async (withSpinner = true) => {
    if (withSpinner) {
      setLoading(true)
    }

    setError(null)

    try {
      const data = await fetchStudents()
      setStudents(data)
    } catch (err) {
      console.error(err)
      setError('Không thể tải danh sách sinh viên. Vui lòng thử lại.')
    } finally {
      if (withSpinner) {
        setLoading(false)
      }
    }
  }, [])

  useEffect(() => {
    loadStudents()
  }, [loadStudents])

  useEffect(() => {
    if (isModalOpen) {
      requestAnimationFrame(() => nameInputRef.current?.focus())
    }
  }, [isModalOpen])

  const grades = useMemo(() => {
    const unique = Array.from(new Set(students.map((student) => student.grade)))
    unique.sort((a, b) => a.localeCompare(b, 'vi', { sensitivity: 'base' }))
    return unique
  }, [students])

  const visibleStudents = useMemo(() => {
    let filtered = [...students]

    if (searchTerm.trim()) {
      filtered = filtered.filter((student) =>
        student.name.toLowerCase().includes(searchTerm.trim().toLowerCase()),
      )
    }

    if (gradeFilter !== 'all') {
      filtered = filtered.filter((student) => student.grade === gradeFilter)
    }

    filtered.sort((a, b) => {
      switch (sortOption) {
        case 'name-asc':
          return a.name.localeCompare(b.name, 'vi', { sensitivity: 'base' })
        case 'name-desc':
          return b.name.localeCompare(a.name, 'vi', { sensitivity: 'base' })
        case 'age-asc':
          return a.age - b.age
        case 'age-desc':
          return b.age - a.age
        case 'grade-asc':
          return a.grade.localeCompare(b.grade, 'vi', { sensitivity: 'base' })
        default:
          return 0
      }
    })

    return filtered
  }, [students, searchTerm, gradeFilter, sortOption])

  const resetForm = () => {
    setFormState(initialFormState)
    setFormErrors(emptyFormErrors)
  }

  const handleClearFilters = () => {
    setSearchTerm('')
    setGradeFilter('all')
    setSortOption('name-asc')
  }

  const handleOpenAddModal = () => {
    setModalMode('add')
    setActiveStudentId(null)
    resetForm()
    setIsModalOpen(true)
  }

  const handleOpenEditModal = (student: Student) => {
    setModalMode('edit')
    setActiveStudentId(student.id)
    setFormState({ name: student.name, age: String(student.age), grade: student.grade })
    setFormErrors(emptyFormErrors)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
  }

  const handleFieldChange = (field: keyof FormState, value: string) => {
    setFormState((previous) => ({ ...previous, [field]: value }))
    setFormErrors((previous) => ({ ...previous, [field]: '' }))
  }

  const validateForm = () => {
    const trimmedName = formState.name.trim()
    const trimmedGrade = formState.grade.trim()
    const ageValue = Number(formState.age)
    const nextErrors: FormErrors = { ...emptyFormErrors }

    if (!trimmedName) {
      nextErrors.name = 'Name không được bỏ trống'
    } else {
      const normalizedName = trimmedName.toLowerCase()
      const duplicate = students.find(
        (student) =>
          student.name.trim().toLowerCase() === normalizedName && student.id !== activeStudentId,
      )
      if (duplicate) {
        nextErrors.name = 'Tên sinh viên không được phép trùng'
      }
    }

    if (!formState.age.trim()) {
      nextErrors.age = 'Age không được bỏ trống'
    } else if (!Number.isFinite(ageValue) || ageValue <= 0) {
      nextErrors.age = 'Tuổi sinh viên phải lớn hơn 0'
    }

    if (!trimmedGrade) {
      nextErrors.grade = 'Grade không được bỏ trống'
    }

    setFormErrors(nextErrors)

    return !nextErrors.name && !nextErrors.age && !nextErrors.grade
  }

  const buildPayload = (): StudentPayload => ({
    name: formState.name.trim(),
    age: Number(formState.age),
    grade: formState.grade.trim(),
  })

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!validateForm()) {
      return
    }

    const payload = buildPayload()

    setLoading(true)
    setError(null)

    try {
      if (modalMode === 'add') {
        await createStudent(payload)
      } else if (activeStudentId !== null) {
        await updateStudent(activeStudentId, payload)
      }

      await loadStudents(false)
      setIsModalOpen(false)
      resetForm()
    } catch (err) {
      console.error(err)
      setError('Không thể lưu dữ liệu. Vui lòng thử lại.')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (student: Student) => {
    const confirmed = window.confirm('Xác nhận xoá học sinh?')
    if (!confirmed) {
      return
    }

    setLoading(true)
    setError(null)

    try {
      await deleteStudent(student.id)
      await loadStudents(false)
    } catch (err) {
      console.error(err)
      setError('Không thể xoá sinh viên. Vui lòng thử lại.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="student-manager">
      {loading && <LoadingOverlay />}

      <StudentManagerHeader onAddStudent={handleOpenAddModal} />

      {error && <ErrorBanner message={error} />}

      <StudentToolbar
        searchTerm={searchTerm}
        gradeFilter={gradeFilter}
        sortOption={sortOption}
        grades={grades}
        onSearchChange={(value) => setSearchTerm(value)}
        onGradeChange={(value) => setGradeFilter(value)}
        onSortChange={(value) => setSortOption(value)}
        onClear={handleClearFilters}
      />

      <StudentList
        students={visibleStudents}
        loading={loading}
        onEdit={handleOpenEditModal}
        onDelete={handleDelete}
      />

      <StudentModal
        open={isModalOpen}
        mode={modalMode}
        formState={formState}
        formErrors={formErrors}
        onClose={handleCloseModal}
        onSubmit={handleSubmit}
        onFieldChange={handleFieldChange}
        nameInputRef={nameInputRef}
      />
    </div>
  )
}

export default StudentManager
