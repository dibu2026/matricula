// Data for demonstration purposes
export const USERS = [
  { id: 1, username: "admin", email: "admin@pablovi.edu.ni", role: "Administrador", status: "Activo" },
  { id: 2, username: "docente1", email: "juan.perez@pablovi.edu.ni", role: "Docente", status: "Activo" },
  { id: 3, username: "padre1", email: "maria.lopez@gmail.com", role: "Tutor", status: "Activo" },
]

export const STUDENTS = [
  { id: 1, code: "EST-2024-001", name: "Carlos", lastname: "Martínez", grade: "5to Grado", section: "A", status: "Activo" },
  { id: 2, code: "EST-2024-002", name: "Ana", lastname: "García", grade: "3er Grado", section: "B", status: "Activo" },
  { id: 3, code: "EST-2024-003", name: "Luis", lastname: "Rodríguez", grade: "1er Grado", section: "A", status: "Activo" },
  { id: 4, code: "EST-2024-004", name: "Sofía", lastname: "Hernández", grade: "2do Año", section: "A", status: "Activo" },
]

export const TEACHERS = [
  { id: 1, name: "Roberto", lastname: "Gómez", email: "r.gomez@pablovi.edu.ni", phone: "8888-1111", type: "Docente", status: "Activo" },
  { id: 2, name: "Elena", lastname: "Torres", email: "e.torres@pablovi.edu.ni", phone: "8888-2222", type: "Docente", status: "Activo" },
  { id: 3, name: "Mario", lastname: "Díaz", email: "m.diaz@pablovi.edu.ni", phone: "8888-3333", type: "Administrativo", status: "Activo" },
]

export const ENROLLMENTS = [
  { id: 1, student: "Carlos Martínez", year: "2025", modality: "Primaria", grade: "6to Grado", section: "A", status: "Matriculado" },
  { id: 2, student: "Ana García", year: "2025", modality: "Primaria", grade: "4to Grado", section: "B", status: "Pendiente" },
]
