import type { SortOption } from './types'

export const SORT_OPTIONS: Array<{ value: SortOption; label: string }> = [
  { value: 'name-asc', label: 'Name A → Z' },
  { value: 'name-desc', label: 'Name Z → A' },
  { value: 'age-asc', label: 'Age Low → High' },
  { value: 'age-desc', label: 'Age High → Low' },
  { value: 'grade-asc', label: 'Grade A → Z' },
]
