import axios from 'axios'
import type { Student } from '../interface/student'

const client = axios.create({
	baseURL: 'http://localhost:8080',
})

export type StudentPayload = Omit<Student, 'id'>

export const fetchStudents = async (): Promise<Student[]> => {
	const response = await client.get<Student[]>('/students')
	return response.data
}

export const createStudent = async (payload: StudentPayload): Promise<Student> => {
	const response = await client.post<Student>('/students', payload)
	return response.data
}

export const updateStudent = async (id: number, payload: StudentPayload): Promise<Student> => {
	const response = await client.put<Student>(`/students/${id}`, payload)
	return response.data
}

export const deleteStudent = async (id: number): Promise<void> => {
	await client.delete(`/students/${id}`)
}
