import { useState, useEffect } from 'react'
import Layout from '../components/Layout'
import { Search, Filter, Download, Plus, GraduationCap, Eye, Upload } from 'lucide-react'
import { storage } from '../utils/Storage.js'
import { Link } from 'react-router-dom'

const Students = () => {
  const [students, setStudents] = useState([])
  const [filteredStudents, setFilteredStudents] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [filters, setFilters] = useState({
    course: 'all',
    section: 'all',
    semester: 'all',
    batch: 'all',
    residentialType: 'all'
  })
  const [selectedStudent, setSelectedStudent] = useState(null)
  const [showDetails, setShowDetails] = useState(false)

  useEffect(() => {
    const loadedStudents = storage.getStudents()
    setStudents(loadedStudents)
    setFilteredStudents(loadedStudents)
  }, [])

  useEffect(() => {
    if (students.length === 0) {
      setFilteredStudents([])
      return
    }

    let filtered = students

    // Search filter
    if (searchTerm) {
      filtered = storage.searchStudents(searchTerm)
    }

    // Apply other filters
    filtered = storage.getStudentsByFilter(filters)

    // Apply search on filtered results if both search and filters are active
    if (searchTerm && (filters.course !== 'all' || filters.section !== 'all' || 
        filters.semester !== 'all' || filters.batch !== 'all' || filters.residentialType !== 'all')) {
      filtered = filtered.filter(student => {
        const searchableFields = [
          student.studentName,
          student.registerNumber,
          student.rollNo,
          student.email,
          student.mobile
        ]
        return searchableFields.some(field => 
          field && field.toString().toLowerCase().includes(searchTerm.toLowerCase())
        )
      })
    }

    setFilteredStudents(filtered)
  }, [students, searchTerm, filters])

  // Get unique values for filter options - only if students exist
  const courses = students.length > 0 ? [...new Set(students.map(s => s.course))].filter(Boolean) : []
  const sections = students.length > 0 ? [...new Set(students.map(s => s.section))].filter(Boolean) : []
  const semesters = students.length > 0 ? [...new Set(students.map(s => s.semester))].filter(Boolean) : []
  const batches = students.length > 0 ? [...new Set(students.map(s => s.batch))].filter(Boolean) : []
  const residentialTypes = students.length > 0 ? [...new Set(students.map(s => s.residentialType))].filter(Boolean) : []

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }))
  }

  const handleExport = () => {
    if (filteredStudents.length === 0) {
      alert('No student data to export. Please upload student data first.')
      return
    }

    const dataStr = JSON.stringify(filteredStudents, null, 2)
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr)
    const exportFileDefaultName = 'students_export.json'
    const linkElement = document.createElement('a')
    linkElement.setAttribute('href', dataUri)
    linkElement.setAttribute('download', exportFileDefaultName)
    linkElement.click()
  }

  const getStatusBadge = (student) => {
    if (student.status === 'active') {
      return <span className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded-full">Active</span>
    }
    return <span className="px-2 py-1 text-xs bg-gray-100 text-gray-800 rounded-full">Inactive</span>
  }

  const getCategoryBadge = (category) => {
    if (category === 'Government Quota') {
      return <span className="px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full">Govt</span>
    }
    return <span className="px-2 py-1 text-xs bg-purple-100 text-purple-800 rounded-full">Mgmt</span>
  }

  const clearFilters = () => {
    setSearchTerm('')
    setFilters({
      course: 'all',
      section: 'all',
      semester: 'all',
      batch: 'all',
      residentialType: 'all'
    })
  }

  const stats = storage.getStudentStatistics()

  // Show empty state if no students
  if (students.length === 0) {
    return (
      <Layout>
        <div className="space-y-6">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Student Management</h1>
              <p className="text-gray-600">Your student database is empty - upload Excel files to get started</p>
            </div>
            <Link to="/student-registration" className="btn btn-primary">
              <Upload className="h-4 w-4 mr-2" />
              Upload Students
            </Link>
          </div>

          {/* Empty State */}
          <div className="card text-center py-12">
            <div className="max-w-md mx-auto">
              <GraduationCap className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No Students Found</h3>
              <p className="text-gray-600 mb-6">
                Your system is completely empty. Upload student data from Excel files to get started with managing your student database.
              </p>
              <div className="space-y-3">
                <Link to="/student-registration" className="btn btn-primary w-full">
                  <Upload className="h-4 w-4 mr-2" />
                  Upload Student Data
                </Link>
                <p className="text-sm text-gray-500">
                  No sample data • All information comes from your uploads
                </p>
              </div>
            </div>
          </div>

          {/* Instructions */}
          <div className="card">
            <h3 className="text-lg font-semibold mb-4">Getting Started</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center p-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Download className="h-6 w-6 text-blue-600" />
                </div>
                <h4 className="font-medium mb-2">1. Download Template</h4>
                <p className="text-sm text-gray-600">Get the Excel template with all required columns</p>
              </div>
              <div className="text-center p-4">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Plus className="h-6 w-6 text-green-600" />
                </div>
                <h4 className="font-medium mb-2">2. Add Your Data</h4>
                <p className="text-sm text-gray-600">Fill the template with your actual student information</p>
              </div>
              <div className="text-center p-4">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Upload className="h-6 w-6 text-purple-600" />
                </div>
                <h4 className="font-medium mb-2">3. Upload & Import</h4>
                <p className="text-sm text-gray-600">Upload your file and import validated student data</p>
              </div>
            </div>
          </div>
        </div>
      </Layout>
    )
  }

  return (
    <Layout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Student Management</h1>
            <p className="text-gray-600">Managing {students.length} students uploaded from your Excel files</p>
          </div>
          <div className="flex gap-2">
            <button onClick={handleExport} className="btn btn-outline">
              <Download className="h-4 w-4 mr-2" />
              Export
            </button>
            <Link to="/student-registration" className="btn btn-primary">
              <Plus className="h-4 w-4 mr-2" />
              Add More Students
            </Link>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Students</p>
                <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
              </div>
              <div className="p-3 rounded-full bg-blue-100">
                <GraduationCap className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Courses</p>
                <p className="text-2xl font-bold text-gray-900">{Object.keys(stats.byCourse).length}</p>
              </div>
              <div className="p-3 rounded-full bg-green-100">
                <Filter className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Hostellers</p>
                <p className="text-2xl font-bold text-gray-900">{stats.byResidentialType['Hosteller'] || 0}</p>
              </div>
              <div className="p-3 rounded-full bg-purple-100">
                <Plus className="h-6 w-6 text-purple-600" />
              </div>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Day Scholars</p>
                <p className="text-2xl font-bold text-gray-900">{stats.byResidentialType['Day Scholar'] || 0}</p>
              </div>
              <div className="p-3 rounded-full bg-orange-100">
                <Plus className="h-6 w-6 text-orange-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="card">
          <h3 className="text-lg font-semibold mb-2">Student Directory</h3>
          <p className="text-gray-600 mb-6">Search and filter through your uploaded student database</p>
          
          <div className="space-y-4 mb-6">
            {/* Search Bar */}
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search by name, register no, roll no, email, or mobile..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="form-input pl-10 w-full"
                />
              </div>
            </div>

            {/* Filters */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4">
              <select
                value={filters.course}
                onChange={(e) => handleFilterChange('course', e.target.value)}
                className="form-input"
              >
                <option value="all">All Courses</option>
                {courses.map(course => (
                  <option key={course} value={course}>{course}</option>
                ))}
              </select>

              <select
                value={filters.section}
                onChange={(e) => handleFilterChange('section', e.target.value)}
                className="form-input"
              >
                <option value="all">All Sections</option>
                {sections.map(section => (
                  <option key={section} value={section}>Section {section}</option>
                ))}
              </select>

              <select
                value={filters.semester}
                onChange={(e) => handleFilterChange('semester', e.target.value)}
                className="form-input"
              >
                <option value="all">All Semesters</option>
                {semesters.map(semester => (
                  <option key={semester} value={semester}>Semester {semester}</option>
                ))}
              </select>

              <select
                value={filters.batch}
                onChange={(e) => handleFilterChange('batch', e.target.value)}
                className="form-input"
              >
                <option value="all">All Batches</option>
                {batches.map(batch => (
                  <option key={batch} value={batch}>{batch}</option>
                ))}
              </select>

              <select
                value={filters.residentialType}
                onChange={(e) => handleFilterChange('residentialType', e.target.value)}
                className="form-input"
              >
                <option value="all">All Types</option>
                {residentialTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>

            {/* Clear Filters Button */}
            {(searchTerm || Object.values(filters).some(f => f !== 'all')) && (
              <button onClick={clearFilters} className="btn btn-outline">
                Clear All Filters
              </button>
            )}
          </div>

          {/* Results Summary */}
          <div className="flex justify-between items-center mb-4">
            <p className="text-sm text-gray-600">
              Showing {filteredStudents.length} of {students.length} uploaded students
            </p>
            <div className="flex gap-2">
              {Object.entries(filters).map(([key, value]) => 
                value !== 'all' && (
                  <span key={key} className="px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full">
                    {key}: {value}
                  </span>
                )
              )}
            </div>
          </div>

          {/* Students Table */}
          <div className="border rounded-md overflow-auto">
            <table className="table">
              <thead>
                <tr>
                  <th>Register No</th>
                  <th>Student Details</th>
                  <th>Course & Section</th>
                  <th>Contact</th>
                  <th>Category</th>
                  <th>Residential</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.length > 0 ? (
                  filteredStudents.map(student => (
                    <tr key={student.id}>
                      <td>
                        <div>
                          <div className="font-medium text-sm">{student.registerNumber}</div>
                          <div className="text-xs text-gray-600">{student.rollNo}</div>
                        </div>
                      </td>
                      <td>
                        <div>
                          <div className="font-medium">{student.studentName}</div>
                          <div className="text-sm text-gray-600">{student.email}</div>
                          <div className="text-xs text-gray-500">Batch: {student.batch}</div>
                        </div>
                      </td>
                      <td>
                        <div>
                          <div className="font-medium text-sm">{student.course}</div>
                          <div className="text-sm text-gray-600">Section {student.section}</div>
                          <div className="text-xs text-gray-500">Semester {student.semester}</div>
                        </div>
                      </td>
                      <td>
                        <div>
                          <div className="text-sm">{student.mobile}</div>
                          <div className="text-xs text-gray-600">{student.phone}</div>
                        </div>
                      </td>
                      <td>
                        <div>
                          {getCategoryBadge(student.studentCategory)}
                          <div className="text-xs text-gray-600 mt-1">{student.admissionType}</div>
                        </div>
                      </td>
                      <td>
                        <span className="px-2 py-1 text-xs bg-gray-100 text-gray-800 rounded-full">
                          {student.residentialType}
                        </span>
                      </td>
                      <td>{getStatusBadge(student)}</td>
                      <td>
                        <button 
                          onClick={() => {
                            setSelectedStudent(student)
                            setShowDetails(true)
                          }}
                          className="btn btn-outline btn-sm"
                        >
                          <Eye className="h-3 w-3 mr-1" />
                          View
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="8" className="text-center py-8 text-gray-500">
                      No students match your search criteria. Try adjusting your filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Student Details Modal */}
        {showDetails && selectedStudent && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg max-w-4xl w-full max-h-screen overflow-y-auto">
              <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold">Complete Student Details (From Upload)</h2>
                  <button 
                    onClick={() => setShowDetails(false)}
                    className="btn btn-outline"
                  >
                    Close
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Basic Information */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold border-b pb-2">Basic Information</h3>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div><strong>Register Number:</strong> {selectedStudent.registerNumber}</div>
                      <div><strong>Roll Number:</strong> {selectedStudent.rollNo}</div>
                      <div><strong>Student Name:</strong> {selectedStudent.studentName}</div>
                      <div><strong>Date of Birth:</strong> {selectedStudent.dateOfBirth}</div>
                      <div><strong>Gender:</strong> {selectedStudent.gender}</div>
                      <div><strong>Blood Group:</strong> {selectedStudent.bloodGroup}</div>
                      <div><strong>Nationality:</strong> {selectedStudent.nationality}</div>
                      <div><strong>Religion:</strong> {selectedStudent.religion}</div>
                      <div><strong>Community:</strong> {selectedStudent.community}</div>
                      <div><strong>Aadhar Number:</strong> {selectedStudent.aadharNo}</div>
                    </div>
                  </div>

                  {/* Academic Information */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold border-b pb-2">Academic Information</h3>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div><strong>Course:</strong> {selectedStudent.course}</div>
                      <div><strong>Section:</strong> {selectedStudent.section}</div>
                      <div><strong>Semester:</strong> {selectedStudent.semester}</div>
                      <div><strong>Batch:</strong> {selectedStudent.batch}</div>
                      <div><strong>Admission Date:</strong> {selectedStudent.admissionDate}</div>
                      <div><strong>Year Joined:</strong> {selectedStudent.yearJoined}</div>
                      <div><strong>Application No:</strong> {selectedStudent.applicationNo}</div>
                      <div><strong>Student Category:</strong> {selectedStudent.studentCategory}</div>
                      <div><strong>Admission Type:</strong> {selectedStudent.admissionType}</div>
                      <div><strong>Residential Type:</strong> {selectedStudent.residentialType}</div>
                    </div>
                  </div>

                  {/* Contact Information */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold border-b pb-2">Contact Information</h3>
                    <div className="space-y-2 text-sm">
                      <div><strong>Email:</strong> {selectedStudent.email}</div>
                      <div><strong>Mobile:</strong> {selectedStudent.mobile}</div>
                      <div><strong>Phone:</strong> {selectedStudent.phone}</div>
                      <div><strong>Address:</strong> {selectedStudent.address}</div>
                      <div><strong>Native Place:</strong> {selectedStudent.nativePlace}</div>
                      <div><strong>City:</strong> {selectedStudent.city}</div>
                      <div><strong>Pin Code:</strong> {selectedStudent.pinCode}</div>
                    </div>
                  </div>

                  {/* Family Information */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold border-b pb-2">Family Information</h3>
                    <div className="space-y-2 text-sm">
                      <div><strong>Father Name:</strong> {selectedStudent.fatherName}</div>
                      <div><strong>Father Occupation:</strong> {selectedStudent.fatherOccupation}</div>
                      <div><strong>Father Income:</strong> ₹{selectedStudent.fatherIncome}</div>
                      <div><strong>Mother Name:</strong> {selectedStudent.motherName}</div>
                      <div><strong>First Graduate:</strong> {selectedStudent.firstGraduate}</div>
                    </div>
                  </div>

                  {/* Identification Marks */}
                  <div className="space-y-4 md:col-span-2">
                    <h3 className="text-lg font-semibold border-b pb-2">Identification Marks</h3>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div><strong>ID Mark 1:</strong> {selectedStudent.idMark1}</div>
                      <div><strong>ID Mark 2:</strong> {selectedStudent.idMark2}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  )
}

export default Students