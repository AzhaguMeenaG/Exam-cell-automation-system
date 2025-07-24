import { useState, useEffect } from 'react'
import Layout from '../components/Layout'
import { ClipboardList, Plus, Calendar, Clock, MapPin } from 'lucide-react'
import { storage } from '../utils/Storage.js'

const departments = ['CSE', 'ECE', 'EEE', 'Civil', 'Mech', 'AIDS', 'IT', 'VLSI', 'CSE Cyber']
const examTypes = ['Internal 1', 'Internal 2', 'Internal 3', 'Practical', 'Final']
const statusOptions = ['scheduled', 'ongoing', 'completed', 'cancelled']

const Exams = () => {
  const [exams, setExams] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [activeStatusFilter, setActiveStatusFilter] = useState('all')
  const [newExam, setNewExam] = useState({
    department: departments[0],
    year: 1,
    semester: 1,
    type: examTypes[0],
    examDate: '',
    startTime: '',
    endTime: '',
    room: '',
    invigilator: '',
    status: 'scheduled',
    selectedCourses: []
  })
  const [availableCourses, setAvailableCourses] = useState([])

  useEffect(() => {
    // Load exams from storage if needed, or keep as is
    setExams(storage.getItem('exam_cell_exams', []))
  }, [])

  useEffect(() => {
    // Fetch courses for selected department, year, semester (flexible matching)
    const allCourses = storage.getCourses()
    // Helper to convert number to Roman
    const numberToRoman = (num) => {
      const numberMap = {
        1: "I", 2: "II", 3: "III", 4: "IV", 5: "V", 6: "VI", 7: "VII", 8: "VIII"
      }
      return numberMap[num] || String(num)
    }
    const selectedDept = String(newExam.department).toLowerCase().trim()
    const selectedSem = String(newExam.semester).toUpperCase().trim()
    const selectedSemNum = parseInt(newExam.semester)
    const selectedSemRoman = numberToRoman(selectedSemNum)
    // const selectedYear = parseInt(newExam.year) // (not used)
    // Try to match flexibly
    let filtered = allCourses.filter(c => {
      // Department match (case-insensitive, partial)
      const courseDept = String(c.department || '').toLowerCase().trim()
      const deptMatch = courseDept === selectedDept || courseDept.includes(selectedDept) || selectedDept.includes(courseDept)
      // Semester match (number or Roman)
      const courseSem = String(c.semester || '').toUpperCase().trim()
      const semMatch = courseSem === selectedSem || courseSem === selectedSemRoman || selectedSem === numberToRoman(parseInt(courseSem))
      // Year match (by yearJoined or year field)
      let yearMatch = true
      if (c.yearJoined) {
        let courseYear
        if (typeof c.yearJoined === 'string') {
          const yearMatch = c.yearJoined.match(/\d{4}/)
          courseYear = yearMatch ? parseInt(yearMatch[0]) : null
        } else {
          courseYear = parseInt(c.yearJoined)
        }
        // Accept if yearJoined is within 4 years of now (for engineering)
        const now = new Date().getFullYear()
        yearMatch = courseYear && (now - courseYear < 5)
      }
      return deptMatch && semMatch && yearMatch
    })
    setAvailableCourses(filtered)
  }, [newExam.department, newExam.year, newExam.semester])

  const handleNewExamChange = (e) => {
    const { name, value } = e.target
    setNewExam(prev => ({ ...prev, [name]: value }))
  }

  const handleCourseSelect = (e) => {
    const options = Array.from(e.target.selectedOptions).map(opt => opt.value)
    setNewExam(prev => ({ ...prev, selectedCourses: options }))
  }

  const addNewExam = () => {
    if (!newExam.selectedCourses.length) {
      alert('Please select at least one course.')
      return
    }
    const nextId = exams.length + 1
    const newExamEntries = newExam.selectedCourses.map((courseId, idx) => {
      const course = availableCourses.find(c => c.id === courseId)
      return {
        id: nextId + idx,
        courseId: courseId,
        courseName: course ? course.courseName : '',
        department: newExam.department,
        year: parseInt(newExam.year),
        semester: newExam.semester,
        type: newExam.type,
        examDate: newExam.examDate,
        startTime: newExam.startTime,
        endTime: newExam.endTime,
        room: newExam.room,
        invigilator: newExam.invigilator,
        status: newExam.status,
        totalMarks: 50,
        passingMarks: 20
      }
    })
    setExams(prev => [...newExamEntries, ...prev])
    storage.setItem('exam_cell_exams', [...newExamEntries, ...exams])
    setNewExam({
      department: departments[0],
      year: 1,
      semester: 1,
      type: examTypes[0],
      examDate: '',
      startTime: '',
      endTime: '',
      room: '',
      invigilator: '',
      status: 'scheduled',
      selectedCourses: []
    })
    setShowForm(false)
  }

  const stats = {
    scheduled: exams.filter(e => e.status === 'scheduled').length,
    ongoing: exams.filter(e => e.status === 'ongoing').length,
    completed: exams.filter(e => e.status === 'completed').length,
    cancelled: exams.filter(e => e.status === 'cancelled').length,
  }

  const getTypeBadge = (type) => {
    const colors = {
      'Internal 1': 'bg-blue-100 text-blue-800',
      'Internal 2': 'bg-green-100 text-green-800',
      'Internal 3': 'bg-purple-100 text-purple-800',
      'Practical': 'bg-yellow-100 text-yellow-800',
      'Final': 'bg-red-100 text-red-800'
    }
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${colors[type]}`}>
        {type}
      </span>
    )
  }

  const handleStatusChange = (id, newStatus) => {
    setExams(prev =>
      prev.map(exam =>
        exam.id === id ? { ...exam, status: newStatus } : exam
      )
    )
    storage.setItem('exam_cell_exams', exams.map(exam =>
      exam.id === id ? { ...exam, status: newStatus } : exam
    ))
  }

  const renderExamRow = (exam) => (
    <tr key={exam.id}>
      <td className="font-medium">{exam.type}</td>
      <td>{exam.courseName}</td>
      <td>
        <div className="flex items-center gap-1 text-sm">
          <Calendar className="h-3 w-3" /> {exam.examDate ? new Date(exam.examDate).toLocaleDateString() : ''}
        </div>
        <div className="flex items-center gap-1 text-sm text-gray-600">
          <Clock className="h-3 w-3" /> {exam.startTime} - {exam.endTime}
        </div>
      </td>
      <td>
        <div className="flex items-center gap-1 text-sm">
          <MapPin className="h-3 w-3" /> {exam.room}
        </div>
      </td>
      <td>{exam.invigilator}</td>
      <td>{getTypeBadge(exam.type)}</td>
      <td>
        <select
          className="text-xs border rounded px-2 py-1"
          value={exam.status}
          onChange={(e) => handleStatusChange(exam.id, e.target.value)}
        >
          {statusOptions.map(status => (
            <option key={status} value={status}>{status}</option>
          ))}
        </select>
      </td>
    </tr>
  )

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-900">Examination Schedule</h1>
          <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
            <Plus className="h-4 w-4 mr-2" />
            {showForm ? 'Close Form' : 'Schedule Exam'}
          </button>
        </div>

        {/* New Exam Form */}
        {showForm && (
          <div className="border p-4 rounded-md bg-gray-50 space-y-2">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <label className="block font-semibold mb-1">Department</label>
                <select name="department" value={newExam.department} onChange={handleNewExamChange} className="input">
                  {departments.map(dep => <option key={dep}>{dep}</option>)}
                </select>
                <div className="text-xs text-gray-500 mt-1">Select the department for the exam.</div>
              </div>
              <div>
                <label className="block font-semibold mb-1">Year</label>
                <select name="year" value={newExam.year} onChange={handleNewExamChange} className="input">
                  {[1,2,3,4].map(y => <option key={y} value={y}>{y}</option>)}
                </select>
                <div className="text-xs text-gray-500 mt-1">Select the year of study.</div>
              </div>
              <div>
                <label className="block font-semibold mb-1">Semester</label>
                <select name="semester" value={newExam.semester} onChange={handleNewExamChange} className="input">
                  {[1,2,3,4,5,6,7,8].map(s => <option key={s} value={s}>{s}</option>)}
                </select>
                <div className="text-xs text-gray-500 mt-1">Select the semester.</div>
              </div>
              <div>
                <label className="block font-semibold mb-1">Exam Type</label>
                <select name="type" value={newExam.type} onChange={handleNewExamChange} className="input">
                  {examTypes.map(t => <option key={t}>{t}</option>)}
                </select>
                <div className="text-xs text-gray-500 mt-1">Select the type of exam (e.g., Internal, Final).</div>
              </div>
              <div>
                <label className="block font-semibold mb-1">Exam Date</label>
                <input name="examDate" type="date" value={newExam.examDate} onChange={handleNewExamChange} className="input" />
                <div className="text-xs text-gray-500 mt-1">Choose the exam date.</div>
              </div>
              <div>
                <label className="block font-semibold mb-1">Start Time</label>
                <input name="startTime" type="time" value={newExam.startTime} onChange={handleNewExamChange} className="input" />
                <div className="text-xs text-gray-500 mt-1">Enter the start time.</div>
              </div>
              <div>
                <label className="block font-semibold mb-1">End Time</label>
                <input name="endTime" type="time" value={newExam.endTime} onChange={handleNewExamChange} className="input" />
                <div className="text-xs text-gray-500 mt-1">Enter the end time.</div>
              </div>
              <div>
                <label className="block font-semibold mb-1">Room</label>
                <input name="room" value={newExam.room} onChange={handleNewExamChange} placeholder="Room" className="input" />
                <div className="text-xs text-gray-500 mt-1">Enter the exam room/venue.</div>
              </div>
              <div>
                <label className="block font-semibold mb-1">Invigilator</label>
                <input name="invigilator" value={newExam.invigilator} onChange={handleNewExamChange} placeholder="Invigilator" className="input" />
                <div className="text-xs text-gray-500 mt-1">Enter the invigilator's name.</div>
              </div>
              <div>
                <label className="block font-semibold mb-1">Status</label>
                <select name="status" value={newExam.status} onChange={handleNewExamChange} className="input">
                  {statusOptions.map(s => <option key={s}>{s}</option>)}
                </select>
                <div className="text-xs text-gray-500 mt-1">Set the exam status.</div>
              </div>
            </div>
            {/* Course Multi-Select */}
            <div className="mt-2">
              <label className="block font-semibold mb-1">Select Courses for Exam:</label>
              <select multiple className="input w-full h-32" value={newExam.selectedCourses} onChange={handleCourseSelect}>
                {availableCourses.length === 0 && <option disabled>No courses available for the selected department, year, and semester.</option>}
                {availableCourses.map(c => (
                  <option key={c.id} value={c.id}>{c.courseCode} - {c.courseName}</option>
                ))}
              </select>
              <div className="text-xs text-gray-500 mt-1">Hold Ctrl (Windows) or Cmd (Mac) to select multiple courses.</div>
            </div>
            <button className="btn btn-success mt-2" onClick={addNewExam}>Add Exam(s)</button>
          </div>
        )}

        {/* Dashboard Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-4 border rounded-md bg-blue-50 text-center">
            <h4 className="text-lg font-semibold text-blue-800">Scheduled</h4>
            <p className="text-2xl font-bold text-blue-900">{stats.scheduled}</p>
          </div>
          <div className="p-4 border rounded-md bg-yellow-50 text-center">
            <h4 className="text-lg font-semibold text-yellow-800">Ongoing</h4>
            <p className="text-2xl font-bold text-yellow-900">{stats.ongoing}</p>
          </div>
          <div className="p-4 border rounded-md bg-green-50 text-center">
            <h4 className="text-lg font-semibold text-green-800">Completed</h4>
            <p className="text-2xl font-bold text-green-900">{stats.completed}</p>
          </div>
          <div className="p-4 border rounded-md bg-red-50 text-center">
            <h4 className="text-lg font-semibold text-red-800">Cancelled</h4>
            <p className="text-2xl font-bold text-red-900">{stats.cancelled}</p>
          </div>
        </div>

        {/* Status Filter */}
        <div className="flex flex-wrap gap-2">
          <button
            className={`btn ${activeStatusFilter === 'all' ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => setActiveStatusFilter('all')}
          >
            All
          </button>
          {statusOptions.map(status => (
            <button
              key={status}
              className={`btn ${activeStatusFilter === status ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setActiveStatusFilter(status)}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </button>
          ))}
        </div>

        {/* Grouped Table */}
        {departments.map(dept => (
          <div key={dept} className="space-y-4">
            <h2 className="text-2xl font-bold text-blue-700 border-b pb-2">{dept} Department</h2>

            {[1, 2, 3, 4].map(year => (
              [1, 2].map(sem => {
                const filtered = exams.filter(e =>
                  e.department === dept &&
                  e.year === year &&
                  e.semester == sem &&
                  (activeStatusFilter === 'all' || e.status === activeStatusFilter)
                )

                return (
                  <div key={`${year}-${sem}`} className="border rounded-md p-4 bg-gray-50">
                    <h3 className="text-lg font-semibold mb-3">
                      Year {year} - Semester {sem}
                    </h3>
                    <div className="overflow-x-auto">
                      <table className="table">
                        <thead>
                          <tr>
                            <th>Exam</th>
                            <th>Course</th>
                            <th>Date & Time</th>
                            <th>Venue</th>
                            <th>Invigilator</th>
                            <th>Type</th>
                            <th>Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {filtered.map(renderExamRow)}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )
              })
            ))}
          </div>
        ))}
      </div>
    </Layout>
  )
}

export default Exams