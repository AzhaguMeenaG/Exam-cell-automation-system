
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Sidebar from '../components/Sidebar'
import { 
  GraduationCap, 
  BookOpen, 
  Users, 
  BarChart3,
  ArrowRight,
  CheckCircle
} from 'lucide-react'
import { storage } from '../utils/Storage.js'

const Home = () => {
  const stats = {
    students: storage.getStudents().length,
    courses: storage.getCourses().length,
    staff: storage.getStaff().length,
    exams: 0,
  }

  const features = [
    {
      icon: Users,
      title: 'Student Management',
      description: 'Register students in bulk from Excel files and manage their academic information',
      link: '/student-registration',
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
    },
    {
      icon: BookOpen,
      title: 'Course Registration',
      description: 'Import courses and automatically map them to students by department and year',
      link: '/course-registration',
      color: 'text-green-600',
      bgColor: 'bg-green-100',
    },
    {
      icon: BarChart3,
      title: 'Comprehensive Reports',
      description: 'Generate detailed reports for individual students and batch analytics',
      link: '/reports',
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
    },
    {
      icon: CheckCircle,
      title: 'Exam Management',
      description: 'Schedule examinations and manage the complete examination process',
      link: '/dashboard',
      color: 'text-orange-600',
      bgColor: 'bg-orange-100',
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 ml-64">
          {/* Hero Section */}
          <section className="relative h-96 bg-gradient-to-br from-blue-900 to-purple-900 flex items-center justify-center">
            <div className="text-center text-white px-6">
              <div className="mb-6">
                <div className="w-20 h-20 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <GraduationCap className="h-10 w-10 text-white" />
                </div>
              </div>
              <h1 className="text-5xl font-bold mb-4">
                Exam Cell Management System
              </h1>
              <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
                Streamline your college examination process with comprehensive
                student registration, course mapping, and automated report generation.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/dashboard" className="btn btn-primary bg-white text-blue-900 hover:bg-gray-100">
                  Go to Dashboard
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
                <Link to="/student-registration" className="btn btn-outline border-white text-white hover:bg-white hover:text-blue-900">
                  Register Students
                </Link>
              </div>
            </div>
          </section>

          {/* Stats Section */}
          <section className="py-12 px-6">
            <div className="max-w-7xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
                <div className="card hover:shadow-md transition">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Registered Students</p>
                      <p className="text-3xl font-bold text-blue-600">{stats.students}</p>
                    </div>
                    <div className="p-3 rounded-full bg-blue-100">
                      <Users className="h-8 w-8 text-blue-600" />
                    </div>
                  </div>
                </div>

                <div className="card hover:shadow-md transition">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Active Courses</p>
                      <p className="text-3xl font-bold text-green-600">{stats.courses}</p>
                    </div>
                    <div className="p-3 rounded-full bg-green-100">
                      <BookOpen className="h-8 w-8 text-green-600" />
                    </div>
                  </div>
                </div>

                <div className="card hover:shadow-md transition">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Faculty Members</p>
                      <p className="text-3xl font-bold text-purple-600">{stats.staff}</p>
                    </div>
                    <div className="p-3 rounded-full bg-purple-100">
                      <CheckCircle className="h-8 w-8 text-purple-600" />
                    </div>
                  </div>
                </div>

                <div className="card hover:shadow-md transition">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Scheduled Exams</p>
                      <p className="text-3xl font-bold text-orange-600">{stats.exams}</p>
                    </div>
                    <div className="p-3 rounded-full bg-orange-100">
                      <BarChart3 className="h-8 w-8 text-orange-600" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Features Section */}
              <div className="mb-12">
                <div className="text-center mb-10">
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">
                    Complete Exam Management Solution
                  </h2>
                  <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                    Our system provides all the tools you need to efficiently
                    manage your college's examination process, from student
                    registration to result generation.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {features.map((feature, index) => {
                    const Icon = feature.icon
                    return (
                      <div key={index} className="card hover:shadow-lg transition group cursor-pointer">
                        <Link to={feature.link}>
                          <div className={`w-12 h-12 rounded-lg ${feature.bgColor} flex items-center justify-center mb-4 group-hover:scale-110 transition`}>
                            <Icon className={`h-6 w-6 ${feature.color}`} />
                          </div>
                          <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition">
                            {feature.title}
                          </h3>
                          <p className="text-sm text-gray-600">
                            {feature.description}
                          </p>
                        </Link>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  )
}

export default Home