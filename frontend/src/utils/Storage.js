// Storage utility class - completely dynamic, no sample data
class Storage {
  constructor() {
    this.STORAGE_KEYS = {
      STUDENTS: 'exam_cell_students',
      COURSES: 'exam_cell_courses',
      STAFF: 'exam_cell_staff',
      EXAMS: 'exam_cell_exams',
      RESULTS: 'exam_cell_results',
    }
  }

  getItem(key, defaultValue = []) {
    try {
      const item = localStorage.getItem(key)
      return item ? JSON.parse(item) : defaultValue
    } catch (error) {
      console.error(`Error getting ${key} from localStorage:`, error)
      return defaultValue
    }
  }

  setItem(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch (error) {
      console.error(`Error setting ${key} in localStorage:`, error)
    }
  }

  _generateId() {
    return `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`
  }

  // Students - No sample data, purely from user uploads
  getStudents() {
    return this.getItem(this.STORAGE_KEYS.STUDENTS, [])
  }

  setStudents(students) {
    this.setItem(this.STORAGE_KEYS.STUDENTS, students)
  }

  addStudent(student) {
    const students = this.getStudents()
    students.push({ ...student, id: this._generateId() })
    this.setStudents(students)
  }

  updateStudent(id, updates) {
    const students = this.getStudents()
    const index = students.findIndex(s => s.id === id)
    if (index !== -1) {
      students[index] = { ...students[index], ...updates }
      this.setStudents(students)
    }
  }

  deleteStudent(id) {
    const students = this.getStudents().filter(s => s.id !== id)
    this.setStudents(students)
  }

  // Search students by various fields
  searchStudents(searchTerm) {
    const students = this.getStudents()
    if (students.length === 0) return []
    
    return students.filter(student => {
      const searchableFields = [
        student.studentName,
        student.registerNumber,
        student.rollNo,
        student.email,
        student.course,
        student.section,
        student.batch,
        student.mobile
      ]
      return searchableFields.some(field => 
        field && field.toString().toLowerCase().includes(searchTerm.toLowerCase())
      )
    })
  }

  // Get students by filters
  getStudentsByFilter(filters) {
    let students = this.getStudents()
    if (students.length === 0) return []
    
    if (filters.course && filters.course !== 'all') {
      students = students.filter(s => s.course === filters.course)
    }
    
    if (filters.section && filters.section !== 'all') {
      students = students.filter(s => s.section === filters.section)
    }
    
    if (filters.semester && filters.semester !== 'all') {
      students = students.filter(s => s.semester === filters.semester)
    }
    
    if (filters.batch && filters.batch !== 'all') {
      students = students.filter(s => s.batch === filters.batch)
    }
    
    if (filters.residentialType && filters.residentialType !== 'all') {
      students = students.filter(s => s.residentialType === filters.residentialType)
    }
    
    return students
  }

  // Courses - Add sample data for development
  getCourses() {
    const courses = this.getItem(this.STORAGE_KEYS.COURSES, [])
    if (courses && courses.length > 0) {
      return courses
    }

    const sampleCourses = [
      {
        id: 'C101',
        courseCode: 'CS101',
        courseName: 'Introduction to Computer Science',
        department: 'Computer Science',
        year: 1,
        semester: 1,
        credits: 3,
        instructor: 'Dr. Smith',
        description: 'Fundamentals of programming and computer science.',
        prerequisites: [],
      },
      {
        id: 'E202',
        courseCode: 'EE202',
        courseName: 'Digital Circuits',
        department: 'Electrical Engineering',
        year: 2,
        semester: 3,
        credits: 4,
        instructor: 'Dr. Jones',
        description: 'Design and analysis of digital logic circuits.',
        prerequisites: ['CS101'],
      },
      {
        id: 'M301',
        courseCode: 'ME301',
        courseName: 'Thermodynamics',
        department: 'Mechanical Engineering',
        year: 3,
        semester: 5,
        credits: 3,
        instructor: 'Dr. Williams',
        description: 'Principles of energy, heat, and work.',
        prerequisites: [],
      },
       {
        id: 'C405',
        courseCode: 'CS405',
        courseName: 'Advanced Algorithms',
        department: 'Computer Science',
        year: 4,
        semester: 7,
        credits: 3,
        instructor: 'Dr. Brown',
        description: 'In-depth study of algorithm design and analysis.',
        prerequisites: ['CS101'],
      },
    ]

    this.setCourses(sampleCourses)
    return sampleCourses
  }

  setCourses(courses) {
    this.setItem(this.STORAGE_KEYS.COURSES, courses)
  }

  addCourse(course) {
    const courses = this.getCourses()
    courses.push({ ...course, id: this._generateId() })
    this.setCourses(courses)
  }

  updateCourse(id, updates) {
    const courses = this.getCourses()
    const index = courses.findIndex(c => c.id === id)
    if (index !== -1) {
      courses[index] = { ...courses[index], ...updates }
      this.setCourses(courses)
    }
  }

  deleteCourse(id) {
    const courses = this.getCourses().filter(c => c.id !== id)
    this.setCourses(courses)
  }

  // Staff - No sample data
  getStaff() {
    return this.getItem(this.STORAGE_KEYS.STAFF, [])
  }

  setStaff(staff) {
    this.setItem(this.STORAGE_KEYS.STAFF, staff)
  }

  addStaff(member) {
    const staff = this.getStaff()
    staff.push({ ...member, id: this._generateId() })
    this.setStaff(staff)
  }

  // Analytics and Statistics - Only for actual user data
  getStudentStatistics() {
    const students = this.getStudents()
    
    if (students.length === 0) {
      return {
        total: 0,
        byCourse: {},
        bySection: {},
        bySemester: {},
        byBatch: {},
        byGender: {},
        byCategory: {},
        byResidentialType: {},
        byCommunity: {},
        byFirstGraduate: {},
      }
    }
    
    const stats = {
      total: students.length,
      byCourse: {},
      bySection: {},
      bySemester: {},
      byBatch: {},
      byGender: {},
      byCategory: {},
      byResidentialType: {},
      byCommunity: {},
      byFirstGraduate: {},
    }

    students.forEach(student => {
      // Course distribution
      stats.byCourse[student.course] = (stats.byCourse[student.course] || 0) + 1
      
      // Section distribution
      stats.bySection[student.section] = (stats.bySection[student.section] || 0) + 1
      
      // Semester distribution
      stats.bySemester[student.semester] = (stats.bySemester[student.semester] || 0) + 1
      
      // Batch distribution
      stats.byBatch[student.batch] = (stats.byBatch[student.batch] || 0) + 1
      
      // Gender distribution
      stats.byGender[student.gender] = (stats.byGender[student.gender] || 0) + 1
      
      // Category distribution
      stats.byCategory[student.studentCategory] = (stats.byCategory[student.studentCategory] || 0) + 1
      
      // Residential type distribution
      stats.byResidentialType[student.residentialType] = (stats.byResidentialType[student.residentialType] || 0) + 1
      
      // Community distribution
      stats.byCommunity[student.community] = (stats.byCommunity[student.community] || 0) + 1
      
      // First graduate distribution
      stats.byFirstGraduate[student.firstGraduate] = (stats.byFirstGraduate[student.firstGraduate] || 0) + 1
    })

    return stats
  }

  // Results methods
  getResults() {
    return this.getItem(this.STORAGE_KEYS.RESULTS, [])
  }

  setResults(results) {
    this.setItem(this.STORAGE_KEYS.RESULTS, results)
  }

  addResult(result) {
    const results = this.getResults()
    results.push({ ...result, id: this._generateId() })
    this.setResults(results)
  }

  updateResult(id, updates) {
    const results = this.getResults()
    const index = results.findIndex(r => r.id === id)
    if (index !== -1) {
      results[index] = { ...results[index], ...updates }
      this.setResults(results)
    }
  }

  deleteResult(id) {
    const results = this.getResults().filter(r => r.id !== id)
    this.setResults(results)
  }

  // Utility methods
  clearAllData() {
    Object.values(this.STORAGE_KEYS).forEach(key => {
      localStorage.removeItem(key)
    })
  }

  exportData() {
    const data = {}
    Object.values(this.STORAGE_KEYS).forEach(key => {
      data[key] = this.getItem(key, null)
    })
    return JSON.stringify(data, null, 2)
  }

  exportStudentData() {
    const students = this.getStudents()
    return JSON.stringify(students, null, 2)
  }

  importData(jsonData) {
    try {
      const data = JSON.parse(jsonData)
      for (const key in data) {
        if (Object.values(this.STORAGE_KEYS).includes(key)) {
          this.setItem(key, data[key])
        }
      }
      return { success: true }
    } catch (error) {
      console.error("Error importing data:", error)
      return { success: false, error: 'Invalid JSON format' }
    }
  }

  // Check if system has any data
  hasAnyData() {
    return Object.values(this.STORAGE_KEYS).some(key => {
      const item = localStorage.getItem(key)
      return item && item !== '[]' && item !== '{}'
    })
  }

  // Get system status
  getSystemStatus() {
    const studentCount = this.getStudents().length
    const courseCount = this.getCourses().length
    const staffCount = this.getStaff().length
    const examCount = this.getExams().length
    const resultCount = this.getResults().length

    return {
      studentCount,
      courseCount,
      staffCount,
      examCount,
      resultCount,
      lastBackup: 'N/A', 
      hasData: this.hasAnyData(),
    }
  }
}

// Create and export a single instance
const storage = new Storage();
export { storage };
export default storage;