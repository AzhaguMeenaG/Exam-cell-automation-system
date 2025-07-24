import { useState } from 'react'
import Layout from '../components/Layout'
import { Users, Plus, Shield, Mail, Phone, UserCheck } from 'lucide-react'

const Members = () => {
  const [members] = useState([
    {
      id: '1',
      name: 'Dr. Rajesh Kumar',
      role: 'Chairman',
      department: 'Computer Science',
      email: 'rajesh.kumar@college.edu',
      phone: '9876543210',
      joinDate: '2020-01-15',
      permissions: ['Admin', 'Reports', 'Exams'],
    },
    {
      id: '2',
      name: 'Prof. Priya Sharma',
      role: 'Vice Chairman',
      department: 'Electrical Engineering',
      email: 'priya.sharma@college.edu',
      phone: '9876543211',
      joinDate: '2020-06-01',
      permissions: ['Reports', 'Exams'],
    },
    {
      id: '3',
      name: 'Dr. Amit Patel',
      role: 'Secretary',
      department: 'Mechanical Engineering',
      email: 'amit.patel@college.edu',
      phone: '9876543212',
      joinDate: '2021-01-10',
      permissions: ['Exams', 'Schedule'],
    },
    {
      id: '4',
      name: 'Ms. Sneha Reddy',
      role: 'Member',
      department: 'Civil Engineering',
      email: 'sneha.reddy@college.edu',
      phone: '9876543213',
      joinDate: '2021-08-15',
      permissions: ['Exams'],
    },
  ])

  const getRoleBadge = (role) => {
    switch (role) {
      case 'Chairman':
        return <span className="px-2 py-1 text-xs bg-red-100 text-red-800 rounded-full">Chairman</span>
      case 'Vice Chairman':
        return <span className="px-2 py-1 text-xs bg-orange-100 text-orange-800 rounded-full">Vice Chairman</span>
      case 'Secretary':
        return <span className="px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full">Secretary</span>
      default:
        return <span className="px-2 py-1 text-xs bg-gray-100 text-gray-800 rounded-full">Member</span>
    }
  }

  const getInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('')
  }

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Exam Cell Members</h1>
            <p className="text-gray-600">Manage committee members and administrators</p>
          </div>
          <button className="btn btn-primary">
            <Plus className="h-4 w-4 mr-2" />
            Add Member
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Members</p>
                <p className="text-2xl font-bold text-gray-900">{members.length}</p>
              </div>
              <Users className="h-8 w-8 text-blue-600" />
            </div>
          </div>

          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Administrators</p>
                <p className="text-2xl font-bold text-gray-900">
                  {members.filter(m => ['Chairman', 'Vice Chairman', 'Secretary'].includes(m.role)).length}
                </p>
              </div>
              <Shield className="h-8 w-8 text-green-600" />
            </div>
          </div>

          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Departments</p>
                <p className="text-2xl font-bold text-gray-900">
                  {new Set(members.map(m => m.department)).size}
                </p>
              </div>
              <UserCheck className="h-8 w-8 text-purple-600" />
            </div>
          </div>

          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Since</p>
                <p className="text-2xl font-bold text-gray-900">2020</p>
              </div>
              <Users className="h-8 w-8 text-orange-600" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Committee Members */}
          <div className="lg:col-span-2">
            <div className="card">
              <h3 className="text-lg font-semibold mb-2">Committee Members</h3>
              <p className="text-gray-600 mb-6">Exam cell committee members and their roles</p>
              
              <div className="border rounded-md overflow-auto">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Member</th>
                      <th>Role</th>
                      <th>Department</th>
                      <th>Contact</th>
                      <th>Permissions</th>
                      <th>Join Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {members.map((member) => (
                      <tr key={member.id}>
                        <td>
                          <div className="flex items-center">
                            <div className="w-8 h-8 bg-gray-400 rounded-full flex items-center justify-center mr-3">
                              <span className="text-white text-xs font-medium">
                                {getInitials(member.name)}
                              </span>
                            </div>
                            <div>
                              <div className="font-medium">{member.name}</div>
                            </div>
                          </div>
                        </td>
                        <td>{getRoleBadge(member.role)}</td>
                        <td>{member.department}</td>
                        <td>
                          <div className="space-y-1">
                            <div className="flex items-center gap-1 text-sm">
                              <Mail className="h-3 w-3" />
                              {member.email}
                            </div>
                            <div className="flex items-center gap-1 text-sm">
                              <Phone className="h-3 w-3" />
                              {member.phone}
                            </div>
                          </div>
                        </td>
                        <td>
                          <div className="flex flex-wrap gap-1">
                            {member.permissions.map((permission, index) => (
                              <span
                                key={index}
                                className="px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full"
                              >
                                {permission}
                              </span>
                            ))}
                          </div>
                        </td>
                        <td>{new Date(member.joinDate).toLocaleDateString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Committee Structure */}
          <div>
            <div className="card">
              <h3 className="text-lg font-semibold mb-2">Committee Structure</h3>
              <p className="text-gray-600 mb-6">Organizational hierarchy</p>
              
              <div className="space-y-4">
                {members
                  .sort((a, b) => {
                    const roleOrder = { Chairman: 0, 'Vice Chairman': 1, Secretary: 2, Member: 3 }
                    return roleOrder[a.role] - roleOrder[b.role]
                  })
                  .map((member) => (
                    <div key={member.id} className="flex items-center p-3 border rounded-lg">
                      <div className="w-10 h-10 bg-gray-400 rounded-full flex items-center justify-center mr-3">
                        <span className="text-white text-sm font-medium">
                          {getInitials(member.name)}
                        </span>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-sm">{member.name}</span>
                          {getRoleBadge(member.role)}
                        </div>
                        <p className="text-xs text-gray-600">{member.department}</p>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>

        {/* Permissions Overview */}
        <div className="card">
          <h3 className="text-lg font-semibold mb-2">Permissions Overview</h3>
          <p className="text-gray-600 mb-6">System access and permissions for committee members</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {['Admin', 'Reports', 'Exams', 'Schedule'].map((permission) => {
              const memberCount = members.filter(m => m.permissions.includes(permission)).length
              return (
                <div key={permission} className="p-4 border rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium">{permission}</h4>
                    <span className="px-2 py-1 text-xs bg-gray-100 text-gray-800 rounded-full">
                      {memberCount}
                    </span>
                  </div>
                  <div className="space-y-1">
                    {members
                      .filter(m => m.permissions.includes(permission))
                      .map((member) => (
                        <div key={member.id} className="text-sm text-gray-600">
                          {member.name}
                        </div>
                      ))}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </Layout>
  )
}

export default Members