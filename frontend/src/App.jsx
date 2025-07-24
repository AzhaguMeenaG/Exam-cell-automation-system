import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './Pages/Home.jsx'
import Dashboard from './Pages/Dashboard.jsx'
import StudentRegistration from './Pages/StudentRegistration.jsx'
import CourseRegistration from './Pages/CourseRegistration.jsx'
import Students from './Pages/Students.jsx'
import Courses from './Pages/Courses.jsx'
import Staff from './Pages/Staff.jsx'
import Reports from './Pages/Reports.jsx'
import Notfound from './Pages/Notfound.jsx'
import Results from './Pages/Results.jsx'
import Schedule from './Pages/Schedule.jsx'
import Members from './Pages/Members.jsx'
import Settings from './Pages/Settings.jsx'
import Exams from './Pages/Exams.jsx'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/student-registration" element={<StudentRegistration />} />
          <Route path="/course-registration" element={<CourseRegistration />} />
          <Route path="/students" element={<Students />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/staff" element={<Staff />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/results" element={<Results />} />
          <Route path="/members" element={<Members />} />
          <Route path="/schedule" element={<Schedule />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/exams" element={<Exams />} />
          <Route path="*" element={<Notfound />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App
