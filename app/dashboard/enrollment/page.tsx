"use client"

import { useState } from "react"
import { ENROLLMENTS } from "@/lib/mock-data"
import { Plus, Search, FileCheck, Printer } from 'lucide-react'

export default function EnrollmentPage() {
  const [enrollments, setEnrollments] = useState(ENROLLMENTS)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Gestión de Matrícula</h1>
          <p className="text-slate-500">Proceso de inscripción y asignación de cupos</p>
        </div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-blue-700 transition-colors">
          <Plus className="w-4 h-4" />
          <span>Nueva Solicitud</span>
        </button>
      </div>

      {/* Status Cards */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
          <h4 className="text-blue-800 font-bold">Matrícula Ordinaria</h4>
          <p className="text-sm text-blue-600">15 Ene - 15 Feb 2025</p>
        </div>
        <div className="bg-white p-4 rounded-lg border border-slate-200">
          <h4 className="text-slate-800 font-bold">Cupos Disponibles</h4>
          <p className="text-sm text-slate-600">Primaria: 45 / Secundaria: 20</p>
        </div>
        <div className="bg-white p-4 rounded-lg border border-slate-200">
          <h4 className="text-slate-800 font-bold">Solicitudes Web</h4>
          <p className="text-sm text-slate-600">12 pendientes de revisión</p>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex justify-between items-center">
          <h3 className="font-bold text-slate-800">Listado de Matrículas 2025</h3>
          <div className="relative w-64">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Buscar estudiante..." 
              className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-md text-sm"
            />
          </div>
        </div>
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-50 text-slate-500 font-medium">
            <tr>
              <th className="px-6 py-3">Estudiante</th>
              <th className="px-6 py-3">Año Lectivo</th>
              <th className="px-6 py-3">Modalidad</th>
              <th className="px-6 py-3">Grado/Sección</th>
              <th className="px-6 py-3">Estado</th>
              <th className="px-6 py-3 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {enrollments.map((item) => (
              <tr key={item.id} className="hover:bg-slate-50">
                <td className="px-6 py-4 font-medium text-slate-800">{item.student}</td>
                <td className="px-6 py-4">{item.year}</td>
                <td className="px-6 py-4">{item.modality}</td>
                <td className="px-6 py-4">{item.grade} - {item.section}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    item.status === 'Matriculado' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {item.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-right space-x-2">
                  <button className="text-slate-600 hover:text-blue-600" title="Validar Documentos">
                    <FileCheck className="w-4 h-4" />
                  </button>
                  <button className="text-slate-600 hover:text-blue-600" title="Imprimir Comprobante">
                    <Printer className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
