"use client"

import { useState } from "react"
import { TEACHERS } from "@/lib/mock-data"
import { Plus, Search, Mail, Phone } from 'lucide-react'

export default function PersonnelPage() {
  const [teachers] = useState(TEACHERS)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Personal Docente y Administrativo</h1>
          <p className="text-slate-500">Gestión de recursos humanos y asignaciones</p>
        </div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-blue-700 transition-colors">
          <Plus className="w-4 h-4" />
          <span>Registrar Personal</span>
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-50 text-slate-500 font-medium">
            <tr>
              <th className="px-6 py-3">Nombre</th>
              <th className="px-6 py-3">Tipo</th>
              <th className="px-6 py-3">Contacto</th>
              <th className="px-6 py-3">Estado</th>
              <th className="px-6 py-3 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {teachers.map((teacher) => (
              <tr key={teacher.id} className="hover:bg-slate-50">
                <td className="px-6 py-4">
                  <div className="font-medium text-slate-800">{teacher.name} {teacher.lastname}</div>
                </td>
                <td className="px-6 py-4">
                  <span className="bg-slate-100 text-slate-600 px-2 py-1 rounded text-xs">{teacher.type}</span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex flex-col space-y-1 text-xs text-slate-500">
                    <div className="flex items-center"><Mail className="w-3 h-3 mr-1"/> {teacher.email}</div>
                    <div className="flex items-center"><Phone className="w-3 h-3 mr-1"/> {teacher.phone}</div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="text-green-600 bg-green-50 px-2 py-1 rounded-full text-xs font-medium">{teacher.status}</span>
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="text-blue-600 hover:underline text-xs">Ver Perfil</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
