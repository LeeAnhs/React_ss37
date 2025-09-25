import type { FormEvent, RefObject } from 'react'
import type { Student } from '../../interface/student'

export type SortOption = 'name-asc' | 'name-desc' | 'age-asc' | 'age-desc' | 'grade-asc'

export type ModalMode = 'add' | 'edit'

export type FormState = {
	name: string
	age: string
	grade: string
}

export type FormErrors = {
	name: string
	age: string
	grade: string
}

export type StudentManagerState = {
	students: Student[]
	loading: boolean
	error: string | null
	searchTerm: string
	gradeFilter: string
	sortOption: SortOption
	isModalOpen: boolean
	modalMode: ModalMode
	activeStudentId: number | null
	formState: FormState
	formErrors: FormErrors
}

export type StudentModalProps = {
	open: boolean
	mode: ModalMode
	formState: FormState
	formErrors: FormErrors
	onClose: () => void
	onSubmit: (event: FormEvent<HTMLFormElement>) => void
	onFieldChange: (field: keyof FormState, value: string) => void
	nameInputRef: RefObject<HTMLInputElement | null>
}

export type StudentToolbarProps = {
	searchTerm: string
	gradeFilter: string
	sortOption: SortOption
	grades: string[]
	onSearchChange: (value: string) => void
	onGradeChange: (value: string) => void
	onSortChange: (value: SortOption) => void
	onClear: () => void
}

export type StudentListProps = {
	students: Student[]
	loading: boolean
	onEdit: (student: Student) => void
	onDelete: (student: Student) => void
}

export type StudentCardProps = {
	student: Student
	onEdit: (student: Student) => void
	onDelete: (student: Student) => void
}
