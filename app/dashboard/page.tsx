import { Users, GraduationCap, BookOpen, AlertCircle } from 'lucide-react'

export default function DashboardHome() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-800">Panel Principal</h1>
        <div className="text-sm text-slate-500">
          Ciclo Escolar 2025 - <span className="text-green-600 font-medium">Activo</span>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
              <GraduationCap className="w-6 h-6" />
            </div>
            <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full">+12%</span>
          </div>
          <h3 className="text-2xl font-bold text-slate-800">1,245</h3>
          <p className="text-sm text-slate-500">Estudiantes Activos</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-purple-50 text-purple-600 rounded-lg">
              <Users className="w-6 h-6" />
            </div>
            <span className="text-xs font-medium text-slate-600 bg-slate-50 px-2 py-1 rounded-full">Total</span>
          </div>
          <h3 className="text-2xl font-bold text-slate-800">84</h3>
          <p className="text-sm text-slate-500">Personal Docente</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-orange-50 text-orange-600 rounded-lg">
              <BookOpen className="w-6 h-6" />
            </div>
            <span className="text-xs font-medium text-orange-600 bg-orange-50 px-2 py-1 rounded-full">En Proceso</span>
          </div>
          <h3 className="text-2xl font-bold text-slate-800">45</h3>
          <p className="text-sm text-slate-500">Matrículas Pendientes</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-red-50 text-red-600 rounded-lg">
              <AlertCircle className="w-6 h-6" />
            </div>
            <span className="text-xs font-medium text-red-600 bg-red-50 px-2 py-1 rounded-full">Atención</span>
          </div>
          <h3 className="text-2xl font-bold text-slate-800">3</h3>
          <p className="text-sm text-slate-500">Alertas del Sistema</p>
        </div>
      </div>

      {/* Recent Activity Table */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-100">
          <h3 className="font-bold text-slate-800">Actividad Reciente</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500 font-medium">
              <tr>
                <th className="px-6 py-3">Usuario</th>
                <th className="px-6 py-3">Acción</th>
                <th className="px-6 py-3">Módulo</th>
                <th className="px-6 py-3">Fecha</th>
                <th className="px-6 py-3">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr className="hover:bg-slate-50">
                <td className="px-6 py-4 font-medium text-slate-800">admin</td>
                <td className="px-6 py-4">Inicio de Sesión</td>
                <td className="px-6 py-4">Seguridad</td>
                <td className="px-6 py-4">Hace 2 min</td>
                <td className="px-6 py-4"><span className="text-green-600 bg-green-50 px-2 py-1 rounded-full text-xs">Exitoso</span></td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="px-6 py-4 font-medium text-slate-800">secretaria</td>
                <td className="px-6 py-4">Registro Estudiante</td>
                <td className="px-6 py-4">Matrícula</td>
                <td className="px-6 py-4">Hace 15 min</td>
                <td className="px-6 py-4"><span className="text-green-600 bg-green-50 px-2 py-1 rounded-full text-xs">Exitoso</span></td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="px-6 py-4 font-medium text-slate-800">docente1</td>
                <td className="px-6 py-4">Carga de Notas</td>
                <td className="px-6 py-4">Académico</td>
                <td className="px-6 py-4">Hace 1 hora</td>
                <td className="px-6 py-4"><span className="text-green-600 bg-green-50 px-2 py-1 rounded-full text-xs">Exitoso</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
