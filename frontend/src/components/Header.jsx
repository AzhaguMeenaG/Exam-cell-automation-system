import { Link, useLocation } from 'react-router-dom'
import { Menu, Bell, User } from 'lucide-react'
import { useState } from 'react'

const Header = () => {
  const location = useLocation()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navItems = [
    { path: '/student-registration', label: 'Student Registration' },
    { path: '/course-registration', label: 'Course Registration' },
    { path: '/staff', label: 'Staff' },
    { path: '/members', label: 'Members' },
    { path: '/exams', label: 'Exams' },
    { path: '/results', label: 'Results' },
    { path: '/schedule', label: 'Schedule' },
    { path: '/reports', label: 'Reports' },
  ]

  return (
    <header className="bg-white shadow border-b fixed top-0 left-0 right-0 z-50">
      <div className="px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo and Title */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-lg">EC</span>
              </div>
              <div className="ml-3">
                <h1 className="text-xl font-bold text-gray-900">Exam Cell</h1>
                <p className="text-sm text-gray-600">College Management System</p>
              </div>
            </Link>
          </div>

          {/* Navigation Links - Desktop */}
          <nav className="hidden lg:flex items-center">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`px-3 py-2 rounded-md text-sm font-medium transition ml-6 ${
                  location.pathname === item.path
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right Side Controls */}
          <div className="flex items-center">
            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2 rounded-md hover:bg-gray-100"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <Menu className="w-5 h-5" />
            </button>

            {/* Notifications */}
            <button className="relative p-2 rounded-md hover:bg-gray-100 ml-2">
              <Bell className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 h-5 w-5 bg-red-600 rounded-full text-xs text-white flex items-center justify-center">
                3
              </span>
            </button>

            {/* User Menu */}
            <button className="flex items-center ml-2 p-2 rounded-md hover:bg-gray-100">
              <div className="w-8 h-8 bg-gray-400 rounded-full flex items-center justify-center">
                <User className="w-4 h-4 text-white" />
              </div>
              <span className="ml-2 text-sm font-medium hidden md:block">Admin</span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t">
            <nav className="flex flex-col pt-4">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition mb-2 ${
                    location.pathname === item.path
                      ? 'bg-blue-100 text-blue-700'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header