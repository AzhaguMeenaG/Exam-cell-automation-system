import { useState } from 'react'
import Layout from '../components/Layout'
import { BarChart3, Download, Users, BookOpen, FileText, TrendingUp } from 'lucide-react'
import { storage } from '../utils/Storage.js'

const Reports = () => {
  const [activeTab, setActiveTab] = useState('overview')
  const [filters, setFilters] = useState({
    department: 'all',
    year: 'all',
    semester: 'all',
  })

  const students = storage.getStudents()
  const courses = storage.getCourses()
  const staff = storage.getStaff()

  // Calculate statistics
  const stats = {
    totalStudents: students.length,
    totalCourses: courses.length,
    totalStaff: staff.length,
    departments: new Set([...students.map(s => s.department), ...courses.map(c => c.department)]).size,
  }

  // Department-wise statistics
  const departmentStats = students.reduce((acc, student) => {
    if (!acc[student.department]) {
      acc[student.department] = {
        name: student.department,
        students: 0,
        courses: 0,
      }
    }
    acc[student.department].students++
    return acc
  }, {})

  courses.forEach(course => {
    if (departmentStats[course.department]) {
      departmentStats[course.department].courses++
    }
  })

  // Year-wise distribution
  const yearWiseStats = students.reduce((acc, student) => {
    const year = `Year ${student.year}`
    if (!acc[year]) {
      acc[year] = 0
    }
    acc[year]++
    return acc
  }, {})

  const handleExportReport = (reportType) => {
    let data = []
    let filename = ''

    switch (reportType) {
      case 'students':
        data = students
        filename = 'students_report.json'
        break
      case 'courses':
        data = courses
        filename = 'courses_report.json'
        break
      case 'departments':
        data = Object.values(departmentStats)
        filename = 'departments_report.json'
        break
      default:
        data = stats
        filename = 'overview_report.json'
    }

    const dataStr = JSON.stringify(data, null, 2)
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr)
    const linkElement = document.createElement('a')
    linkElement.setAttribute('href', dataUri)
    linkElement.setAttribute('download', filename)
    linkElement.click()
  }

  return (
    <Layout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Reports & Analytics</h1>
            <p className="text-gray-600">
              Generate comprehensive reports and view system analytics
            </p>
          </div>
          <button
            onClick={() => handleExportReport('overview')}
            className="btn btn-primary"
          >
            <Download className="h-4 w-4 mr-2" />
            Export All Reports
          </button>
        </div>

        {/* Tabs */}
        <div className="border-b">
          <nav className="-mb-px flex space-x-8">
            <button
              onClick={() => setActiveTab('overview')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'overview'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab('departments')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'departments'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Departments
            </button>
            <button
              onClick={() => setActiveTab('students')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'students'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Student Reports
            </button>
            <button
              onClick={() => setActiveTab('courses')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'courses'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Course Reports
            </button>
          </nav>
        </div>

        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Overview Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="card">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Total Students</p>
                    <p className="text-2xl font-bold text-blue-600">{stats.totalStudents}</p>
                  </div>
                  <Users className="h-8 w-8 text-blue-600" />
                </div>
              </div>

              <div className="card">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Total Courses</p>
                    <p className="text-2xl font-bold text-green-600">{stats.totalCourses}</p>
                  </div>
                  <BookOpen className="h-8 w-8 text-green-600" />
                </div>
              </div>

              <div className="card">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Total Staff</p>
                    <p className="text-2xl font-bold text-purple-600">{stats.totalStaff}</p>
                  </div>
                  <Users className="h-8 w-8 text-purple-600" />
                </div>
              </div>

              <div className="card">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Departments</p>
                    <p className="text-2xl font-bold text-orange-600">{stats.departments}</p>
                  </div>
                  <BarChart3 className="h-8 w-8 text-orange-600" />
                </div>
              </div>
            </div>

            {/* Year-wise Distribution */}
            <div className="card">
              <h3 className="text-lg font-semibold mb-4">Student Distribution by Year</h3>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {Object.entries(yearWiseStats).map(([year, count]) => (
                  <div key={year} className="bg-gray-50 rounded-lg p-4 text-center">
                    <p className="text-2xl font-bold text-blue-600">{count}</p>
                    <p className="text-sm text-gray-600">{year}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'departments' && (
          <div className="space-y-6">
            <div className="card">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">Department-wise Statistics</h3>
                <button
                  onClick={() => handleExportReport('departments')}
                  className="btn btn-outline"
                >
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </button>
              </div>

              <div className="overflow-auto">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Department</th>
                      <th>Students</th>
                      <th>Courses</th>
                      <th>Staff</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {Object.values(departmentStats).map(dept => {
                      const deptStaff = staff.filter(s => s.department === dept.name).length
                      return (
                        <tr key={dept.name}>
                          <td className="font-medium">{dept.name}</td>
                          <td>{dept.students}</td>
                          <td>{dept.courses}</td>
                          <td>{deptStaff}</td>
                          <td>
                            <button className="btn btn-outline btn-sm">
                              <FileText className="h-3 w-3 mr-1" />
                              Details
                            </button>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'students' && (
          <div className="space-y-6">
            <div className="card">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">Student Reports</h3>
                <button
                  onClick={() => handleExportReport('students')}
                  className="btn btn-outline"
                >
                  <Download className="h-4 w-4 mr-2" />
                  Export Student Data
                </button>
              </div>

              {/* Filters */}
              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <select
                  value={filters.department}
                  onChange={(e) => setFilters({...filters, department: e.target.value})}
                  className="form-input"
                >
                  <option value="all">All Departments</option>
                  {Object.keys(departmentStats).map(dept => (
                    <option key={dept} value={dept}>{dept}</option>
                  ))}
                </select>

                <select
                  value={filters.year}
                  onChange={(e) => setFilters({...filters, year: e.target.value})}
                  className="form-input"
                >
                  <option value="all">All Years</option>
                  <option value="1">Year 1</option>
                  <option value="2">Year 2</option>
                  <option value="3">Year 3</option>
                  <option value="4">Year 4</option>
                </select>

                <select
                  value={filters.semester}
                  onChange={(e) => setFilters({...filters, semester: e.target.value})}
                  className="form-input"
                >
                  <option value="all">All Semesters</option>
                  {[1,2,3,4,5,6,7,8].map(sem => (
                    <option key={sem} value={sem}>Semester {sem}</option>
                  ))}
                </select>
              </div>

              {/* Recent Registrations */}
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-medium mb-2">Recent Registrations (Last 30 days)</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {students.slice(0, 6).map(student => (
                    <div key={student.id} className="bg-white rounded p-3">
                      <p className="font-medium text-sm">{student.name}</p>
                      <p className="text-xs text-gray-600">{student.rollNumber} • {student.department}</p>
                      <p className="text-xs text-gray-500">{student.registrationDate}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'courses' && (
          <div className="space-y-6">
            <div className="card">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">Course Reports</h3>
                <button
                  onClick={() => handleExportReport('courses')}
                  className="btn btn-outline"
                >
                  <Download className="h-4 w-4 mr-2" />
                  Export Course Data
                </button>
              </div>

              {/* Course Summary */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="flex items-center">
                    <BookOpen className="h-8 w-8 text-blue-600 mr-3" />
                    <div>
                      <p className="text-lg font-bold text-blue-600">
                        {courses.filter(c => c.type === 'core').length}
                      </p>
                      <p className="text-sm text-blue-800">Core Courses</p>
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 rounded-lg p-4">
                  <div className="flex items-center">
                    <BookOpen className="h-8 w-8 text-green-600 mr-3" />
                    <div>
                      <p className="text-lg font-bold text-green-600">
                        {courses.filter(c => c.type === 'elective').length}
                      </p>
                      <p className="text-sm text-green-800">Elective Courses</p>
                    </div>
                  </div>
                </div>

                <div className="bg-purple-50 rounded-lg p-4">
                  <div className="flex items-center">
                    <TrendingUp className="h-8 w-8 text-purple-600 mr-3" />
                    <div>
                      <p className="text-lg font-bold text-purple-600">
                        {courses.reduce((sum, c) => sum + c.credits, 0)}
                      </p>
                      <p className="text-sm text-purple-800">Total Credits</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Course List */}
              <div className="overflow-auto">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Course Code</th>
                      <th>Course Name</th>
                      <th>Department</th>
                      <th>Credits</th>
                      <th>Instructor</th>
                      <th>Capacity</th>
                    </tr>
                  </thead>
                  <tbody>
                    {courses.map(course => (
                      <tr key={course.id}>
                        <td className="font-medium">{course.courseCode}</td>
                        <td>{course.courseName}</td>
                        <td>{course.department}</td>
                        <td>
                          <span className="px-2 py-1 text-xs bg-gray-100 text-gray-800 rounded-full">
                            {course.credits}
                          </span>
                        </td>
                        <td>{course.instructor}</td>
                        <td>{course.capacity}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  )
}

export default Reports
