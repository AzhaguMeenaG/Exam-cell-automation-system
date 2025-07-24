import { useState, useEffect } from 'react'
import Layout from '../components/Layout'
import { Search, Plus, BookOpen, Download } from 'lucide-react'
import { storage } from '../utils/Storage.js'
import { Link } from 'react-router-dom'

const Courses = () => {
  const [courses, setCourses] = useState([])
  const [filteredCourses, setFilteredCourses] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedDepartment, setSelectedDepartment] = useState('ALL_DEPARTMENTS')
  const [selectedYear, setSelectedYear] = useState('ALL_YEARS')

  useEffect(() => {
    const loadedCourses = storage.getCourses()
    setCourses(loadedCourses)
    setFilteredCourses(loadedCourses)
  }, [])

  useEffect(() => {
    let filtered = courses

    if (searchTerm) {
      filtered = filtered.filter(
        course =>
          course.courseName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          course.courseCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
          course.instructor.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (selectedDepartment && selectedDepartment !== 'ALL_DEPARTMENTS') {
      filtered = filtered.filter(course => course.department === selectedDepartment)
    }

    if (selectedYear && selectedYear !== 'ALL_YEARS') {
      filtered = filtered.filter(course => course.year === parseInt(selectedYear))
    }

    setFilteredCourses(filtered)
  }, [courses, searchTerm, selectedDepartment, selectedYear])

  const departments = [...new Set(courses.map(c => c.department))]
  const years = [...new Set(courses.map(c => c.year))].sort()

  const handleExport = () => {
    const dataStr = JSON.stringify(filteredCourses, null, 2)
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr)
    const exportFileDefaultName = 'courses_export.json'
    const linkElement = document.createElement('a')
    linkElement.setAttribute('href', dataUri)
    linkElement.setAttribute('download', exportFileDefaultName)
    linkElement.click()
  }

  const totalCredits = courses.reduce((sum, course) => sum + course.credits, 0)

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Courses</h1>
            <p className="text-gray-600">Manage and view all courses</p>
          </div>
          <div className="flex gap-2">
            <button onClick={handleExport} className="btn btn-outline">
              <Download className="h-4 w-4 mr-2" />
              Export
            </button>
            <Link to="/course-registration" className="btn btn-primary">
              <Plus className="h-4 w-4 mr-2" />
              Add Courses
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Courses</p>
                <p className="text-2xl font-bold text-gray-900">{courses.length}</p>
              </div>
              <BookOpen className="h-8 w-8 text-blue-600" />
            </div>
          </div>

          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Departments</p>
                <p className="text-2xl font-bold text-gray-900">{departments.length}</p>
              </div>
              <BookOpen className="h-8 w-8 text-green-600" />
            </div>
          </div>

          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Credits</p>
                <p className="text-2xl font-bold text-gray-900">{totalCredits}</p>
              </div>
              <BookOpen className="h-8 w-8 text-purple-600" />
            </div>
          </div>

          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Academic Years</p>
                <p className="text-2xl font-bold text-gray-900">{years.length}</p>
              </div>
              <BookOpen className="h-8 w-8 text-orange-600" />
            </div>
          </div>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold mb-2">Course Directory</h3>
          <p className="text-gray-600 mb-6">Search and filter through all courses</p>
          
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search by course name, code, or instructor..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="form-input pl-10"
                />
              </div>
            </div>

            <select
              value={selectedDepartment}
              onChange={(e) => setSelectedDepartment(e.target.value)}
              className="form-input w-48"
            >
              <option value="ALL_DEPARTMENTS">All Departments</option>
              {departments.map(dept => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </select>

            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="form-input w-32"
            >
              <option value="ALL_YEARS">All Years</option>
              {years.map(year => (
                <option key={year} value={year.toString()}>Year {year}</option>
              ))}
            </select>
          </div>

          <div className="flex justify-between items-center mb-4">
            <p className="text-sm text-gray-600">
              Showing {filteredCourses.length} of {courses.length} courses
            </p>
          </div>

          <div className="border rounded-md overflow-auto">
            <table className="table">
              <thead>
                <tr>
                  <th>Course Code</th>
                  <th>Course Name</th>
                  <th>Department</th>
                  <th>Year</th>
                  <th>Semester</th>
                  <th>Credits</th>
                  <th>Instructor</th>
                  <th>Prerequisites</th>
                </tr>
              </thead>
              <tbody>
                {filteredCourses.length > 0 ? (
                  filteredCourses.map(course => (
                    <tr key={course.id}>
                      <td className="font-medium">{course.courseCode}</td>
                      <td>
                        <div>
                          <div className="font-medium">{course.courseName}</div>
                          {course.description && (
                            <div className="text-sm text-gray-600 truncate max-w-xs">
                              {course.description}
                            </div>
                          )}
                        </div>
                      </td>
                      <td>{course.department}</td>
                      <td>{course.year}</td>
                      <td>{course.semester}</td>
                      <td>
                        <span className="px-2 py-1 text-xs bg-gray-100 text-gray-800 rounded-full">
                          {course.credits}
                        </span>
                      </td>
                      <td>{course.instructor}</td>
                      <td>
                        {course.prerequisites.length > 0 ? (
                          <div className="flex flex-wrap gap-1">
                            {course.prerequisites.slice(0, 2).map((prereq, index) => (
                              <span
                                key={index}
                                className="px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full"
                              >
                                {prereq}
                              </span>
                            ))}
                            {course.prerequisites.length > 2 && (
                              <span className="px-2 py-1 text-xs bg-gray-100 text-gray-800 rounded-full">
                                +{course.prerequisites.length - 2}
                              </span>
                            )}
                          </div>
                        ) : (
                          <span className="text-gray-400 text-sm">None</span>
                        )}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="8" className="text-center py-8 text-gray-500">
                      {courses.length === 0
                        ? "No courses registered yet. Click 'Add Courses' to get started."
                        : "No courses match your search criteria."}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </Layout>
  )
}

export default Courses
