import { useState } from 'react'
import Layout from '../components/Layout'
import { Calendar, Clock, MapPin, Users, Plus, Filter } from 'lucide-react'

const Schedule = () => {
  const [schedules, setSchedules] = useState([
    {
      id: '1',
      title: 'Mid-Term Examinations',
      description: 'Computer Science Department Mid-Term Exams',
      date: '2024-03-15',
      startTime: '09:00',
      endTime: '17:00',
      type: 'exam',
      department: 'Computer Science',
      room: 'Multiple Rooms',
      participants: ['Students', 'Faculty', 'Invigilators'],
      status: 'scheduled',
    },
    {
      id: '2',
      title: 'Faculty Meeting',
      description: 'Monthly exam cell committee meeting',
      date: '2024-03-10',
      startTime: '14:00',
      endTime: '16:00',
      type: 'meeting',
      department: 'All Departments',
      room: 'Conference Hall',
      participants: ['Dr. Kumar', 'Prof. Sharma', 'Dr. Patel'],
      status: 'completed',
    },
    {
      id: '3',
      title: 'Result Declaration Deadline',
      description: 'Final deadline for result submission',
      date: '2024-03-25',
      startTime: '23:59',
      endTime: '23:59',
      type: 'deadline',
      department: 'All Departments',
      room: 'Online',
      participants: ['Faculty'],
      status: 'scheduled',
    },
    {
      id: '4',
      title: 'Practical Examinations',
      description: 'Electronics Department Practical Exams',
      date: '2024-03-18',
      startTime: '10:00',
      endTime: '16:00',
      type: 'exam',
      department: 'Electronics',
      room: 'ECE Lab Complex',
      participants: ['Students', 'Lab Assistants'],
      status: 'scheduled',
    },
    {
      id: '5',
      title: 'Annual Academic Review',
      description: 'Annual review meeting for academic performance',
      date: '2024-03-30',
      startTime: '10:00',
      endTime: '15:00',
      type: 'event',
      department: 'All Departments',
      room: 'Auditorium',
      participants: ['Administration', 'HODs', 'Faculty'],
      status: 'scheduled',
    },
  ])

  const [selectedWeek, setSelectedWeek] = useState(new Date())
  const [selectedType, setSelectedType] = useState('all')

  const getTypeColor = (type) => {
    switch (type) {
      case 'exam':
        return 'bg-blue-100 text-blue-800 border-blue-200'
      case 'meeting':
        return 'bg-green-100 text-green-800 border-green-200'
      case 'deadline':
        return 'bg-red-100 text-red-800 border-red-200'
      case 'event':
        return 'bg-purple-100 text-purple-800 border-purple-200'
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const getStatusBadge = (status) => {
    switch (status) {
      case 'scheduled':
        return <span className="px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full">Scheduled</span>
      case 'ongoing':
        return <span className="px-2 py-1 text-xs bg-yellow-100 text-yellow-800 rounded-full">Ongoing</span>
      case 'completed':
        return <span className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded-full">Completed</span>
      case 'cancelled':
        return <span className="px-2 py-1 text-xs bg-red-100 text-red-800 rounded-full">Cancelled</span>
      default:
        return <span className="px-2 py-1 text-xs bg-gray-100 text-gray-800 rounded-full">{status}</span>
    }
  }

  const filteredSchedules = schedules.filter(schedule => 
    selectedType === 'all' || schedule.type === selectedType
  )

  const stats = {
    total: schedules.length,
    thisWeek: schedules.filter(s => {
      const scheduleDate = new Date(s.date)
      const weekStart = new Date(selectedWeek)
      weekStart.setDate(weekStart.getDate() - weekStart.getDay())
      const weekEnd = new Date(weekStart)
      weekEnd.setDate(weekEnd.getDate() + 6)
      return scheduleDate >= weekStart && scheduleDate <= weekEnd
    }).length,
    upcoming: schedules.filter(s => new Date(s.date) > new Date() && s.status === 'scheduled').length,
    completed: schedules.filter(s => s.status === 'completed').length,
  }

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Schedule Management</h1>
            <p className="text-gray-600">Manage examination schedules and academic events</p>
          </div>
          <button className="btn btn-primary">
            <Plus className="h-4 w-4 mr-2" />
            Add Event
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Events</p>
                <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
              </div>
              <Calendar className="h-8 w-8 text-blue-600" />
            </div>
          </div>

          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">This Week</p>
                <p className="text-2xl font-bold text-blue-600">{stats.thisWeek}</p>
              </div>
              <Clock className="h-8 w-8 text-blue-600" />
            </div>
          </div>

          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Upcoming</p>
                <p className="text-2xl font-bold text-orange-600">{stats.upcoming}</p>
              </div>
              <Calendar className="h-8 w-8 text-orange-600" />
            </div>
          </div>

          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Completed</p>
                <p className="text-2xl font-bold text-green-600">{stats.completed}</p>
              </div>
              <Clock className="h-8 w-8 text-green-600" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Schedule List */}
          <div className="lg:col-span-2">
            <div className="card">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">Scheduled Events</h3>
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="form-input w-32"
                >
                  <option value="all">All Types</option>
                  <option value="exam">Exams</option>
                  <option value="meeting">Meetings</option>
                  <option value="deadline">Deadlines</option>
                  <option value="event">Events</option>
                </select>
              </div>

              <div className="space-y-4">
                {filteredSchedules.map(schedule => (
                  <div key={schedule.id} className={`border-l-4 border rounded-lg p-4 ${getTypeColor(schedule.type)}`}>
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex-1">
                        <h4 className="font-semibold text-lg">{schedule.title}</h4>
                        <p className="text-gray-600 text-sm">{schedule.description}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`px-2 py-1 text-xs rounded-full capitalize ${getTypeColor(schedule.type)}`}>
                          {schedule.type}
                        </span>
                        {getStatusBadge(schedule.status)}
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-gray-500" />
                        <span>{new Date(schedule.date).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-gray-500" />
                        <span>{schedule.startTime} - {schedule.endTime}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-gray-500" />
                        <span>{schedule.room}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4 text-gray-500" />
                        <span>{schedule.department}</span>
                      </div>
                    </div>

                    <div className="mt-3 pt-3 border-t">
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4 text-gray-500" />
                        <span className="text-sm text-gray-600">Participants:</span>
                        <div className="flex flex-wrap gap-1">
                          {schedule.participants.map((participant, index) => (
                            <span key={index} className="px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded-full">
                              {participant}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Calendar View */}
          <div>
            <div className="card">
              <h3 className="text-lg font-semibold mb-4">Quick Calendar</h3>
              
              {/* Mini Calendar */}
              <div className="border rounded-lg p-4 mb-4">
                <div className="text-center mb-4">
                  <h4 className="font-semibold">March 2024</h4>
                </div>
                <div className="grid grid-cols-7 gap-1 text-center text-xs">
                  {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(day => (
                    <div key={day} className="p-2 font-medium text-gray-500">{day}</div>
                  ))}
                  {Array.from({length: 31}, (_, i) => (
                    <div key={i + 1} className={`p-2 hover:bg-blue-100 rounded cursor-pointer ${
                      [10, 15, 18, 25, 30].includes(i + 1) ? 'bg-blue-100 text-blue-800 font-semibold' : ''
                    }`}>
                      {i + 1}
                    </div>
                  ))}
                </div>
              </div>

              {/* Upcoming Events */}
              <div>
                <h4 className="font-semibold mb-3">Upcoming This Week</h4>
                <div className="space-y-2">
                  {schedules
                    .filter(s => s.status === 'scheduled')
                    .slice(0, 3)
                    .map(schedule => (
                      <div key={schedule.id} className="p-3 border rounded-lg">
                        <div className="font-medium text-sm">{schedule.title}</div>
                        <div className="text-xs text-gray-600 flex items-center gap-1 mt-1">
                          <Calendar className="h-3 w-3" />
                          {new Date(schedule.date).toLocaleDateString()}
                        </div>
                        <div className="text-xs text-gray-600 flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {schedule.startTime}
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="card mt-6">
              <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button className="btn btn-primary w-full">
                  <Plus className="h-4 w-4 mr-2" />
                  Schedule Exam
                </button>
                <button className="btn btn-outline w-full">
                  <Calendar className="h-4 w-4 mr-2" />
                  View Full Calendar
                </button>
                <button className="btn btn-outline w-full">
                  <Users className="h-4 w-4 mr-2" />
                  Schedule Meeting
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}

export default Schedule