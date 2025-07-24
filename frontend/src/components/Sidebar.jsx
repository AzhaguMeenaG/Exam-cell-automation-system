import { Link, useLocation } from 'react-router-dom'
import { 
  Home, 
  Users, 
  BookOpen, 
  UserCheck, 
  ClipboardList, 
  BarChart3, 
  Settings,
  Calendar,
  Award,
  Users as MembersIcon,
  FileText
} from 'lucide-react'

const Sidebar = () => {
  const location = useLocation()

  const menuItems = [
    { path: '/dashboard', label: 'Dashboard', icon: Home },
    { path: '/students', label: 'Students', icon: Users },
    { path: '/courses', label: 'Courses', icon: BookOpen },
    { path: '/staff', label: 'Staff', icon: UserCheck },
    { path: '/members', label: 'Members', icon: MembersIcon },
    { path: '/student-registration', label: 'Student Registration', icon: Users },
    { path: '/course-registration', label: 'Course Registration', icon: BookOpen },
    { path: '/exams', label: 'Exams', icon: ClipboardList },
    { path: '/results', label: 'Results', icon: Award },
    { path: '/schedule', label: 'Schedule', icon: Calendar },
    { path: '/reports', label: 'Reports', icon: BarChart3 },
    { path: '/settings', label: 'Settings', icon: Settings },
  ]

  return (
    <aside className="fixed left-0 top-16 h-full w-64 bg-white border-r shadow-md z-40 overflow-y-auto">
      <div className="p-4">
        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon
            const isActive = location.pathname === item.path
            
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center px-3 py-2 rounded-lg text-sm font-medium transition ${
                  isActive
                    ? 'bg-blue-100 text-blue-700 border-r-2 border-blue-600'
                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                }`}
              >
                <Icon className={`w-5 h-5 mr-3 ${isActive ? 'text-blue-600' : 'text-gray-400'}`} />
                {item.label}
              </Link>
            )
          })}
        </nav>
      </div>
    </aside>
  )
}

export default Sidebar