import { useState, useEffect } from 'react'
import Layout from '../components/Layout'
import { 
  Users, 
  BookOpen, 
  UserCheck, 
  TrendingUp,
  Calendar,
  CheckCircle2,
  Upload,
  Database
} from 'lucide-react'
import { storage } from '../utils/Storage.js'
import { Link } from 'react-router-dom'

const Dashboard = () => {
  const [systemStatus, setSystemStatus] = useState({
    studentsCount: 0,
    coursesCount: 0,
    staffCount: 0,
    hasData: false
  })

  useEffect(() => {
    const status = storage.getSystemStatus()
    setSystemStatus(status)
  }, [])

  const quickActions = [
    {
      title: 'Upload Students',
      description: 'Import student data from Excel files',
      link: '/student-registration',
      icon: Users,
      color: 'bg-blue-600',
    },
    {
      title: 'Upload Courses',
      description: 'Import course data and mapping',
      link: '/course-registration',
      icon: BookOpen,
      color: 'bg-green-600',
    },
    {
      title: 'Generate Reports',
      description: 'Create reports from uploaded data',
      link: '/reports',
      icon: TrendingUp,
      color: 'bg-purple-600',
    },
    {
      title: 'Manage Staff',
      description: 'Add and manage faculty members',
      link: '/staff',
      icon: UserCheck,
      color: 'bg-orange-600',
    },
  ]

  const statCards = [
    {
      title: 'Uploaded Students',
      value: systemStatus.studentsCount,
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
      link: '/students',
    },
    {
      title: 'Uploaded Courses',
      value: systemStatus.coursesCount,
      icon: BookOpen,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
      link: '/courses',
    },
    {
      title: 'Staff Members',
      value: systemStatus.staffCount,
      icon: UserCheck,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
      link: '/staff',
    },
    {
      title: 'Data Sources',
      value: 'Excel Files',
      icon: Database,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100',
      link: '/student-registration',
    },
  ]

  return (
    <Layout>
      <div className="space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600">
            {systemStatus.hasData 
              ? `Overview of your uploaded data (${systemStatus.studentsCount} students, ${systemStatus.coursesCount} courses)`
              : 'Your system is empty - upload Excel files to get started'
            }
          </p>
        </div>

        {/* Empty State Notice */}
        {!systemStatus.hasData && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <div className="flex items-center">
              <Upload className="h-8 w-8 text-blue-600 mr-4" />
              <div>
                <h3 className="text-lg font-semibold text-blue-900">Ready to Start</h3>
                <p className="text-blue-700">
                  Your exam cell management system is ready. Upload Excel files with student and course data to begin managing your institution.
                </p>
                <div className="mt-3">
                  <Link to="/student-registration" className="btn btn-primary">
                    <Upload className="h-4 w-4 mr-2" />
                    Upload First Data File
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {statCards.map((stat) => {
            const Icon = stat.icon
            return (
              <div key={stat.title} className="card hover:shadow-md transition">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">
                      {stat.title}
                    </p>
                    <p className="text-2xl font-bold text-gray-900">
                      {stat.value}
                    </p>
                  </div>
                  <div className={`p-3 rounded-full ${stat.bgColor}`}>
                    <Icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                </div>
                <div className="mt-4">
                  <Link to={stat.link} className="btn btn-outline w-full">
                    {systemStatus.hasData ? 'View Details' : 'Upload Data'}
                  </Link>
                </div>
              </div>
            )
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Quick Actions */}
          <div className="lg:col-span-2">
            <div className="card">
              <h3 className="text-lg font-semibold mb-2">Quick Actions</h3>
              <p className="text-gray-600 mb-6">
                {systemStatus.hasData 
                  ? 'Manage your uploaded data and perform common tasks'
                  : 'Upload data files to get started with the system'
                }
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {quickActions.map((action) => {
                  const Icon = action.icon
                  return (
                    <Link key={action.title} to={action.link}>
                      <div className="p-4 border rounded-lg hover:shadow-md transition cursor-pointer">
                        <div className="flex items-center">
                          <div className={`p-2 rounded-lg ${action.color}`}>
                            <Icon className="h-5 w-5 text-white" />
                          </div>
                          <div className="ml-3 flex-1">
                            <h3 className="font-medium text-gray-900">
                              {action.title}
                            </h3>
                            <p className="text-sm text-gray-600">
                              {action.description}
                            </p>
                          </div>
                        </div>
                      </div>
                    </Link>
                  )
                })}
              </div>
            </div>
          </div>

          {/* System Status */}
          <div>
            <div className="card">
              <h3 className="text-lg font-semibold mb-2">System Status</h3>
              <p className="text-gray-600 mb-6">Current data and system health</p>
              
              <div className="space-y-4">
                <div className="flex items-center">
                  <div className={`p-2 rounded-full ${systemStatus.hasData ? 'bg-green-100' : 'bg-gray-100'}`}>
                    <Database className={`h-4 w-4 ${systemStatus.hasData ? 'text-green-600' : 'text-gray-400'}`} />
                  </div>
                  <div className="ml-3 flex-1">
                    <div className="flex items-center">
                      <span className="text-xl font-bold text-gray-900">
                        {systemStatus.hasData ? 'Active' : 'Empty'}
                      </span>
                      <span className={`ml-2 text-xs px-2 py-1 rounded-full ${
                        systemStatus.hasData ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                      }`}>
                        {systemStatus.hasData ? 'Has Data' : 'No Data'}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600">Data Status</p>
                    <p className="text-xs text-gray-500">
                      {systemStatus.hasData 
                        ? 'System contains user-uploaded data'
                        : 'Waiting for data uploads'
                      }
                    </p>
                  </div>
                </div>

                <div className="flex items-center">
                  <div className="p-2 rounded-full bg-blue-100">
                    <Upload className="h-4 w-4 text-blue-600" />
                  </div>
                  <div className="ml-3 flex-1">
                    <div className="flex items-center">
                      <span className="text-xl font-bold text-gray-900">Excel</span>
                      <span className="ml-2 text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                        Ready
                      </span>
                    </div>
                    <p className="text-sm text-gray-600">Import System</p>
                    <p className="text-xs text-gray-500">Excel/CSV import ready</p>
                  </div>
                </div>

                <div className="flex items-center">
                  <div className="p-2 rounded-full bg-purple-100">
                    <TrendingUp className="h-4 w-4 text-purple-600" />
                  </div>
                  <div className="ml-3 flex-1">
                    <div className="flex items-center">
                      <span className="text-xl font-bold text-gray-900">
                        {systemStatus.hasData ? 'Available' : 'Waiting'}
                      </span>
                      <span className={`ml-2 text-xs px-2 py-1 rounded-full ${
                        systemStatus.hasData ? 'bg-purple-100 text-purple-800' : 'bg-gray-100 text-gray-800'
                      }`}>
                        Reports
                      </span>
                    </div>
                    <p className="text-sm text-gray-600">Analytics</p>
                    <p className="text-xs text-gray-500">
                      {systemStatus.hasData ? 'Reports available' : 'Upload data for reports'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Data Source Information */}
        <div className="card">
          <div className="flex items-center mb-4">
            <CheckCircle2 className="h-5 w-5 text-green-600 mr-2" />
            <h3 className="text-lg font-semibold">Data Source Information</h3>
          </div>
          
          <div className="bg-gray-50 rounded-lg p-4">
            <h4 className="font-medium mb-2">📊 Dynamic Data System</h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• <strong>No Sample Data:</strong> System starts completely empty</li>
              <li>• <strong>User-Driven:</strong> All data comes from your Excel uploads</li>
              <li>• <strong>Real-Time:</strong> Statistics update based on your uploaded data</li>
              <li>• <strong>Flexible:</strong> Support for comprehensive student information (34 fields)</li>
              <li>• <strong>Validated:</strong> Data validation ensures quality imports</li>
            </ul>
          </div>

          {!systemStatus.hasData && (
            <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-sm text-blue-800">
                🚀 <strong>Get Started:</strong> Upload your first Excel file with student data to see the system in action!
              </p>
            </div>
          )}
        </div>
      </div>
    </Layout>
  )
}

export default Dashboard