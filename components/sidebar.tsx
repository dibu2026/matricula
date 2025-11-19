"use client"

import Link from "next/link"
import { usePathname } from 'next/navigation'
import { LayoutDashboard, Users, GraduationCap, BookOpen, Calendar, Settings, LogOut, FileText, Briefcase } from 'lucide-react'

const menuItems = [
  { icon: LayoutDashboard, label: "Inicio", href: "/dashboard" },
  { icon: Users, label: "Usuarios", href: "/dashboard/users" },
  { icon: GraduationCap, label: "Estudiantes", href: "/dashboard/students" },
  { icon: Briefcase, label: "Personal", href: "/dashboard/personnel" },
  { icon: BookOpen, label: "Matrícula", href: "/dashboard/enrollment" },
  { icon: Calendar, label: "Académico", href: "/dashboard/academic" },
  { icon: FileText, label: "Reportes", href: "/dashboard/reports" },
  { icon: Settings, label: "Configuración", href: "/dashboard/settings" },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-64 bg-slate-900 text-white min-h-screen flex flex-col fixed left-0 top-0">
      <div className="p-6 border-b border-slate-800">
        <h2 className="text-xl font-bold text-blue-400">Colegio Pablo VI</h2>
        <p className="text-xs text-slate-400 mt-1">Panel Administrativo</p>
      </div>

      <nav className="flex-1 py-6 px-3 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href
          
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center space-x-3 px-3 py-2.5 rounded-lg transition-colors ${
                isActive 
                  ? "bg-blue-600 text-white" 
                  : "text-slate-400 hover:bg-slate-800 hover:text-white"
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </Link>
          )
        })}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <Link 
          href="/"
          className="flex items-center space-x-3 px-3 py-2 text-red-400 hover:bg-red-900/20 hover:text-red-300 rounded-lg transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Cerrar Sesión</span>
        </Link>
      </div>
    </aside>
  )
}
