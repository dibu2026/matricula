"use client"

import { useState } from "react"
import { STUDENTS } from "@/lib/mock-data"
import { Plus, Search, Edit2, Trash2, Filter } from 'lucide-react'

export default function StudentsPage() {
  const [students, setStudents] = useState(STUDENTS)
  const [showForm, setShowForm] = useState(false)
  const [newStudent, setNewStudent] = useState({
    name: "",
    lastname: "",
    grade: "1er Grado",
    section: "A"
  })

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    const student = {
      id: students.length + 1,
      code: `EST-2025-${(students.length + 1).toString().padStart(3, '0')}`,
      name: newStudent.name,
      lastname: newStudent.lastname,
      grade: newStudent.grade,
      section: newStudent.section,
      status: "Activo"
    }
    setStudents([...students, student])
    setShowForm(false)
    setNewStudent({ name: "", lastname: "", grade: "1er Grado", section: "A" })
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Gestión de Estudiantes</h1>
          <p className="text-slate-500">Registro y actualización de datos personales</p>
        </div>
        <button 
          onClick={() => setShowForm(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Nuevo Estudiante</span>
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-100 flex gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="Buscar por nombre o código..." 
            className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <button className="px-4 py-2 border border-slate-200 rounded-md flex items-center space-x-2 text-slate-600 hover:bg-slate-50">
          <Filter className="w-4 h-4" />
          <span>Filtros</span>
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-50 text-slate-500 font-medium">
            <tr>
              <th className="px-6 py-3">Código</th>
              <th className="px-6 py-3">Nombre Completo</th>
              <th className="px-6 py-3">Grado</th>
              <th className="px-6 py-3">Sección</th>
              <th className="px-6 py-3">Estado</th>
              <th className="px-6 py-3 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {students.map((student) => (
              <tr key={student.id} className="hover:bg-slate-50">
                <td className="px-6 py-4 font-mono text-slate-600">{student.code}</td>
                <td className="px-6 py-4 font-medium text-slate-800">{student.name} {student.lastname}</td>
                <td className="px-6 py-4">{student.grade}</td>
                <td className="px-6 py-4">
                  <span className="bg-slate-100 px-2 py-1 rounded text-xs font-bold text-slate-600">{student.section}</span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-green-600 bg-green-50 px-2 py-1 rounded-full text-xs font-medium">{student.status}</span>
                </td>
                <td className="px-6 py-4 text-right space-x-2">
                  <button className="text-blue-600 hover:text-blue-800"><Edit2 className="w-4 h-4" /></button>
                  <button className="text-red-600 hover:text-red-800"><Trash2 className="w-4 h-4" /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal Form */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-lg">
            <h2 className="text-xl font-bold mb-4">Registrar Nuevo Estudiante</h2>
            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Nombre</label>
                  <input 
                    required
                    value={newStudent.name}
                    onChange={e => setNewStudent({...newStudent, name: e.target.value})}
                    className="w-full border border-slate-300 rounded-md px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Apellido</label>
                  <input 
                    required
                    value={newStudent.lastname}
                    onChange={e => setNewStudent({...newStudent, lastname: e.target.value})}
                    className="w-full border border-slate-300 rounded-md px-3 py-2"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Grado</label>
                  <select 
                    value={newStudent.grade}
                    onChange={e => setNewStudent({...newStudent, grade: e.target.value})}
                    className="w-full border border-slate-300 rounded-md px-3 py-2"
                  >
                    <option>1er Grado</option>
                    <option>2do Grado</option>
                    <option>3er Grado</option>
                    <option>4to Grado</option>
                    <option>5to Grado</option>
                    <option>6to Grado</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Sección</label>
                  <select 
                    value={newStudent.section}
                    onChange={e => setNewStudent({...newStudent, section: e.target.value})}
                    className="w-full border border-slate-300 rounded-md px-3 py-2"
                  >
                    <option>A</option>
                    <option>B</option>
                    <option>C</option>
                  </select>
                </div>
              </div>
              <div className="flex justify-end space-x-3 mt-6">
                <button 
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-md"
                >
                  Cancelar
                </button>
                <button 
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                >
                  Guardar Estudiante
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
