import React, { useState, useEffect } from "react";
import Layout from "../components/Layout";
import {
  Users,
  Building,
  GraduationCap,
  Search,
  Plus,
  Phone,
  Mail,
  Calendar,
  BookOpen,
  Eye,
} from "lucide-react";

const departments = [
  "CSE",
  "IT",
  "Civil",
  "AIDS",
  "CSE Cyber",
  "AIML",
  "EEE",
  "ECE",
  "Mechanical",
  "Administration",
];

const sampleStaffData = [
  {
    id: "1",
    name: "Dr. Rajesh Kumar",
    employeeId: "EMP001",
    designation: "Professor",
    department: "CSE",
    category: "Teaching",
    contact: "+91 9876543210",
    email: "rajesh.kumar@college.edu",
    joiningDate: "2015-06-15",
    subjects: ["Data Structures", "Algorithms", "Database Management"],
    experience: 12,
    qualification: "Ph.D in Computer Science",
    course: "Computer Science Engineering",
    salary: 85000,
  },
  {
    id: "2",
    name: "Ms. Priya Sharma",
    employeeId: "EMP002",
    designation: "Assistant Professor",
    department: "IT",
    category: "Teaching",
    contact: "+91 9876543211",
    email: "priya.sharma@college.edu",
    joiningDate: "2018-08-20",
    subjects: ["Web Development", "Software Engineering"],
    experience: 8,
    qualification: "M.Tech in Information Technology",
    course: "Information Technology",
    salary: 65000,
  },
  {
    id: "3",
    name: "Dr. Suresh Reddy",
    employeeId: "EMP003",
    designation: "Head of Department",
    department: "Civil",
    category: "Teaching",
    contact: "+91 9876543212",
    email: "suresh.reddy@college.edu",
    joiningDate: "2012-01-10",
    subjects: ["Structural Engineering", "Concrete Technology"],
    experience: 15,
    qualification: "Ph.D in Civil Engineering",
    course: "Civil Engineering",
    salary: 95000,
  },
  {
    id: "4",
    name: "Mr. Arjun Patel",
    employeeId: "EMP004",
    designation: "Lab Assistant",
    department: "CSE",
    category: "Non-Teaching",
    contact: "+91 9876543213",
    email: "arjun.patel@college.edu",
    joiningDate: "2020-03-25",
    experience: 4,
    qualification: "B.Tech in Computer Science",
    course: "Computer Science Engineering",
    salary: 35000,
  },
  {
    id: "5",
    name: "Dr. Meera Singh",
    employeeId: "EMP005",
    designation: "Associate Professor",
    department: "AIDS",
    category: "Teaching",
    contact: "+91 9876543214",
    email: "meera.singh@college.edu",
    joiningDate: "2016-09-12",
    subjects: ["Machine Learning", "Artificial Intelligence", "Data Science"],
    experience: 10,
    qualification: "Ph.D in Artificial Intelligence",
    course: "Artificial Intelligence and Data Science",
    salary: 78000,
  },
  {
    id: "6",
    name: "Mr. Vikash Kumar",
    employeeId: "EMP006",
    designation: "Assistant Professor",
    department: "CSE Cyber",
    category: "Teaching",
    contact: "+91 9876543215",
    email: "vikash.kumar@college.edu",
    joiningDate: "2019-07-08",
    subjects: ["Cybersecurity", "Network Security", "Ethical Hacking"],
    experience: 6,
    qualification: "M.Tech in Cyber Security",
    course: "Computer Science Engineering (Cyber Security)",
    salary: 68000,
  },
  {
    id: "7",
    name: "Ms. Anita Gupta",
    employeeId: "EMP007",
    designation: "Professor",
    department: "AIML",
    category: "Teaching",
    contact: "+91 9876543216",
    email: "anita.gupta@college.edu",
    joiningDate: "2014-04-22",
    subjects: ["Machine Learning", "Deep Learning", "Neural Networks"],
    experience: 11,
    qualification: "Ph.D in Machine Learning",
    course: "Artificial Intelligence and Machine Learning",
    salary: 82000,
  },
  {
    id: "8",
    name: "Dr. Ramesh Yadav",
    employeeId: "EMP008",
    designation: "Head of Department",
    department: "EEE",
    category: "Teaching",
    contact: "+91 9876543217",
    email: "ramesh.yadav@college.edu",
    joiningDate: "2011-11-15",
    subjects: ["Power Systems", "Electrical Machines", "Control Systems"],
    experience: 16,
    qualification: "Ph.D in Electrical Engineering",
    course: "Electrical and Electronics Engineering",
    salary: 98000,
  },
  {
    id: "9",
    name: "Ms. Kavitha Nair",
    employeeId: "EMP009",
    designation: "Assistant Professor",
    department: "ECE",
    category: "Teaching",
    contact: "+91 9876543218",
    email: "kavitha.nair@college.edu",
    joiningDate: "2017-02-28",
    subjects: ["Digital Signal Processing", "Communication Systems"],
    experience: 7,
    qualification: "M.Tech in Electronics",
    course: "Electronics and Communication Engineering",
    salary: 66000,
  },
  {
    id: "10",
    name: "Mr. Sanjay Mehta",
    employeeId: "EMP010",
    designation: "Professor",
    department: "Mechanical",
    category: "Teaching",
    contact: "+91 9876543219",
    email: "sanjay.mehta@college.edu",
    joiningDate: "2013-05-18",
    subjects: ["Thermodynamics", "Fluid Mechanics", "Heat Transfer"],
    experience: 13,
    qualification: "Ph.D in Mechanical Engineering",
    course: "Mechanical Engineering",
    salary: 87000,
  },
  {
    id: "11",
    name: "Ms. Pooja Agarwal",
    employeeId: "EMP011",
    designation: "Office Administrator",
    department: "Administration",
    category: "Non-Teaching",
    contact: "+91 9876543220",
    email: "pooja.agarwal@college.edu",
    joiningDate: "2019-01-14",
    experience: 5,
    qualification: "MBA in Administration",
    course: "Administration",
    salary: 45000,
  },
  {
    id: "12",
    name: "Mr. Deepak Joshi",
    employeeId: "EMP012",
    designation: "Technical Officer",
    department: "IT",
    category: "Non-Teaching",
    contact: "+91 9876543221",
    email: "deepak.joshi@college.edu",
    joiningDate: "2021-09-07",
    experience: 3,
    qualification: "B.Tech in Information Technology",
    course: "Information Technology",
    salary: 38000,
  },
  {
    id: "13",
    name: "Dr. Neha Verma",
    employeeId: "EMP013",
    designation: "Associate Professor",
    department: "AIDS",
    category: "Teaching",
    contact: "+91 9876543222",
    email: "neha.verma@college.edu",
    joiningDate: "2017-03-15",
    subjects: ["Data Mining", "Big Data Analytics"],
    experience: 9,
    qualification: "Ph.D in Data Science",
    course: "Artificial Intelligence and Data Science",
    salary: 75000,
  },
  {
    id: "14",
    name: "Mr. Arun Kumar",
    employeeId: "EMP014",
    designation: "Lab Technician",
    department: "EEE",
    category: "Non-Teaching",
    contact: "+91 9876543223",
    email: "arun.kumar@college.edu",
    joiningDate: "2019-08-12",
    experience: 5,
    qualification: "Diploma in Electrical Engineering",
    course: "Electrical and Electronics Engineering",
    salary: 32000,
  },
  {
    id: "15",
    name: "Ms. Shweta Pandey",
    employeeId: "EMP015",
    designation: "Assistant Professor",
    department: "Civil",
    category: "Teaching",
    contact: "+91 9876543224",
    email: "shweta.pandey@college.edu",
    joiningDate: "2020-01-20",
    subjects: ["Environmental Engineering", "Transportation Engineering"],
    experience: 6,
    qualification: "M.Tech in Civil Engineering",
    course: "Civil Engineering",
    salary: 62000,
  },
];

export default function Staff() {
  const [staffData, setStaffData] = useState(sampleStaffData);
  const [filteredStaff, setFilteredStaff] = useState(sampleStaffData);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDepartment, setSelectedDepartment] = useState("All Departments");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeView, setActiveView] = useState("directory");
  const [selectedStaff, setSelectedStaff] = useState(null);

  // Filter staff based on search and filters
  useEffect(() => {
    let filtered = staffData;

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(
        (staff) =>
          staff.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          staff.employeeId.toLowerCase().includes(searchTerm.toLowerCase()) ||
          staff.designation.toLowerCase().includes(searchTerm.toLowerCase()) ||
          staff.department.toLowerCase().includes(searchTerm.toLowerCase()),
      );
    }

    // Department filter
    if (selectedDepartment !== "All Departments") {
      filtered = filtered.filter(
        (staff) => staff.department === selectedDepartment,
      );
    }

    // Category filter
    if (selectedCategory !== "All") {
      filtered = filtered.filter(
        (staff) => staff.category === selectedCategory,
      );
    }

    setFilteredStaff(filtered);
  }, [searchTerm, selectedDepartment, selectedCategory, staffData]);

  // Get statistics
  const totalStaff = staffData.length;
  const totalDepartments = departments.length;
  const teachingStaff = staffData.filter(
    (staff) => staff.category === "Teaching",
  ).length;
  const nonTeachingStaff = staffData.filter(
    (staff) => staff.category === "Non-Teaching",
  ).length;

  // Get department-wise staff count
  const getDepartmentStaffCount = (dept) => {
    return staffData.filter((staff) => staff.department === dept).length;
  };

  const getDepartmentTeachingStaff = (dept) => {
    return staffData.filter(
      (staff) => staff.department === dept && staff.category === "Teaching",
    );
  };

  const getDepartmentNonTeachingStaff = (dept) => {
    return staffData.filter(
      (staff) => staff.department === dept && staff.category === "Non-Teaching",
    );
  };

  // Staff Profile Modal Component
  const StaffProfile = ({ staff }) => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-start mb-6">
            <h3 className="text-2xl font-bold text-gray-900">Staff Profile</h3>
            <button
              onClick={() => setSelectedStaff(null)}
              className="text-gray-500 hover:text-gray-700 text-2xl"
            >
              ×
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-1">
              <div className="w-32 h-32 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Users className="w-16 h-16 text-blue-600" />
              </div>
              <div className="text-center">
                <h4 className="font-semibold text-gray-900 text-lg">
                  {staff.name}
                </h4>
                <p className="text-blue-600 font-medium">{staff.designation}</p>
                <p className="text-gray-600">{staff.department}</p>
                <span
                  className={`inline-block px-3 py-1 rounded-full text-sm mt-2 ${
                    staff.category === "Teaching"
                      ? "bg-green-100 text-green-800"
                      : "bg-blue-100 text-blue-800"
                  }`}
                >
                  {staff.category}
                </span>
              </div>
            </div>

            <div className="md:col-span-2">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Employee ID
                    </label>
                    <p className="text-gray-900 font-medium">
                      {staff.employeeId}
                    </p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Course/Department
                    </label>
                    <p className="text-gray-900">{staff.course}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Contact
                    </label>
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-gray-500" />
                      <p className="text-gray-900">{staff.contact}</p>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Email
                    </label>
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-gray-500" />
                      <p className="text-gray-900">{staff.email}</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Joining Date
                    </label>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-gray-500" />
                      <p className="text-gray-900">
                        {new Date(staff.joiningDate).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Experience
                    </label>
                    <p className="text-gray-900">{staff.experience} years</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Salary
                    </label>
                    <p className="text-gray-900">
                      ₹{staff.salary.toLocaleString()}
                    </p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Qualification
                    </label>
                    <p className="text-gray-900">{staff.qualification}</p>
                  </div>
                </div>

                {staff.subjects && staff.subjects.length > 0 && (
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Subjects Teaching
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {staff.subjects.map((subject, index) => (
                        <span
                          key={index}
                          className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm"
                        >
                          {subject}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <Layout>
      <div className="p-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Staff Management
              </h1>
              <p className="text-gray-600">Manage faculty and staff members</p>
            </div>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-2">
              <Plus className="w-4 h-4" />
              Add Staff Member
            </button>
          </div>

          {/* Statistics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {/* Total Staff Card */}
            <div
              className="bg-white p-6 rounded-lg border border-gray-200 cursor-pointer hover:shadow-lg transition-shadow"
              onClick={() => setActiveView("total-staff")}
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-500">
                    Total Staff
                  </h3>
                  <p className="text-2xl font-bold text-blue-600">
                    {totalStaff}
                  </p>
                </div>
              </div>
            </div>

            {/* Departments Card */}
            <div
              className="bg-white p-6 rounded-lg border border-gray-200 cursor-pointer hover:shadow-lg transition-shadow"
              onClick={() => setActiveView("departments")}
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <Building className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-500">
                    Departments
                  </h3>
                  <p className="text-2xl font-bold text-green-600">
                    {totalDepartments}
                  </p>
                </div>
              </div>
            </div>

            {/* Faculty Card */}
            <div
              className="bg-white p-6 rounded-lg border border-gray-200 cursor-pointer hover:shadow-lg transition-shadow"
              onClick={() => setActiveView("faculty")}
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <GraduationCap className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-500">Faculty</h3>
                  <p className="text-2xl font-bold text-purple-600">
                    {teachingStaff}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Staff Profile Modal */}
          {selectedStaff && <StaffProfile staff={selectedStaff} />}

          {/* Main Content Based on Active View */}
          {activeView === "total-staff" && (
            <div className="space-y-6">
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Total Staff Overview - {totalStaff} Members
                </h2>

                {/* Staff Statistics */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <div className="text-3xl font-bold text-blue-600">
                      {totalStaff}
                    </div>
                    <div className="text-sm text-gray-600">Total Staff</div>
                  </div>
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <div className="text-3xl font-bold text-green-600">
                      {teachingStaff}
                    </div>
                    <div className="text-sm text-gray-600">Teaching Staff</div>
                  </div>
                  <div className="text-center p-4 bg-purple-50 rounded-lg">
                    <div className="text-3xl font-bold text-purple-600">
                      {nonTeachingStaff}
                    </div>
                    <div className="text-sm text-gray-600">
                      Non-Teaching Staff
                    </div>
                  </div>
                  <div className="text-center p-4 bg-orange-50 rounded-lg">
                    <div className="text-3xl font-bold text-orange-600">
                      {totalDepartments}
                    </div>
                    <div className="text-sm text-gray-600">Departments</div>
                  </div>
                </div>

                {/* Staff Profiles Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {staffData.map((staff) => (
                    <div
                      key={staff.id}
                      className="bg-gray-50 p-4 rounded-lg hover:shadow-md transition-shadow cursor-pointer"
                      onClick={() => setSelectedStaff(staff)}
                    >
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                          <Users className="w-6 h-6 text-blue-600" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-900">
                            {staff.name}
                          </h4>
                          <p className="text-sm text-gray-600">
                            {staff.designation}
                          </p>
                          <p className="text-sm text-blue-600 font-medium">
                            {staff.department}
                          </p>
                          <div className="flex items-center gap-2 mt-2">
                            <span className="text-xs text-gray-500">
                              {staff.employeeId}
                            </span>
                            <span
                              className={`px-2 py-1 rounded-full text-xs ${
                                staff.category === "Teaching"
                                  ? "bg-green-100 text-green-800"
                                  : "bg-blue-100 text-blue-800"
                              }`}
                            >
                              {staff.category}
                            </span>
                          </div>
                        </div>
                        <button className="text-blue-600 hover:text-blue-800">
                          <Eye className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeView === "departments" && (
            <div className="space-y-6">
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Department-wise Staff Distribution - {totalDepartments}{" "}
                  Departments
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {departments.map((dept) => {
                    const totalDeptStaff = getDepartmentStaffCount(dept);
                    const teachingDeptStaff = getDepartmentTeachingStaff(dept);
                    const nonTeachingDeptStaff =
                      getDepartmentNonTeachingStaff(dept);

                    return (
                      <div
                        key={dept}
                        className="bg-gray-50 rounded-lg p-6 hover:shadow-md transition-shadow"
                      >
                        <div className="flex items-center gap-3 mb-4">
                          <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                            <Building className="w-5 h-5 text-green-600" />
                          </div>
                          <div>
                            <h4 className="font-bold text-gray-900 text-lg">
                              {dept}
                            </h4>
                            <p className="text-sm text-gray-600">Department</p>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <div className="flex justify-between items-center">
                            <span className="text-sm font-medium text-gray-700">
                              Total Staff:
                            </span>
                            <span className="font-bold text-lg">
                              {totalDeptStaff}
                            </span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-green-600">
                              Teaching:
                            </span>
                            <span className="font-medium text-green-600">
                              {teachingDeptStaff.length}
                            </span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-blue-600">
                              Non-Teaching:
                            </span>
                            <span className="font-medium text-blue-600">
                              {nonTeachingDeptStaff.length}
                            </span>
                          </div>
                        </div>

                        {/* Teaching Staff List */}
                        {teachingDeptStaff.length > 0 && (
                          <div className="mt-4 pt-4 border-t border-gray-200">
                            <h5 className="text-sm font-semibold text-green-700 mb-2">
                              Teaching Staff:
                            </h5>
                            <div className="space-y-2">
                              {teachingDeptStaff.map((staff) => (
                                <div
                                  key={staff.id}
                                  className="text-xs bg-white p-2 rounded border cursor-pointer hover:bg-blue-50"
                                  onClick={() => setSelectedStaff(staff)}
                                >
                                  <div className="font-medium text-gray-900">
                                    {staff.name}
                                  </div>
                                  <div className="text-gray-600">
                                    {staff.designation}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Non-Teaching Staff List */}
                        {nonTeachingDeptStaff.length > 0 && (
                          <div className="mt-4 pt-4 border-t border-gray-200">
                            <h5 className="text-sm font-semibold text-blue-700 mb-2">
                              Non-Teaching Staff:
                            </h5>
                            <div className="space-y-2">
                              {nonTeachingDeptStaff.map((staff) => (
                                <div
                                  key={staff.id}
                                  className="text-xs bg-white p-2 rounded border cursor-pointer hover:bg-blue-50"
                                  onClick={() => setSelectedStaff(staff)}
                                >
                                  <div className="font-medium text-gray-900">
                                    {staff.name}
                                  </div>
                                  <div className="text-gray-600">
                                    {staff.designation}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {activeView === "faculty" && (
            <div className="space-y-6">
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Faculty Management
                </h2>

                {/* Faculty Filters */}
                <div className="flex flex-col sm:flex-row gap-4 mb-6">
                  <div className="flex-1">
                    <select
                      value={selectedDepartment}
                      onChange={(e) => setSelectedDepartment(e.target.value)}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="All Departments">
                        All Departments ({totalDepartments})
                      </option>
                      {departments.map((dept) => (
                        <option key={dept} value={dept}>
                          {dept} ({getDepartmentStaffCount(dept)} staff)
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <select
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="All">All Staff ({totalStaff})</option>
                      <option value="Teaching">
                        Teaching Staff ({teachingStaff})
                      </option>
                      <option value="Non-Teaching">
                        Non-Teaching Staff ({nonTeachingStaff})
                      </option>
                    </select>
                  </div>
                </div>

                {/* Faculty Statistics */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">
                      {teachingStaff}
                    </div>
                    <div className="text-xs text-gray-600">Teaching</div>
                  </div>
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">
                      {nonTeachingStaff}
                    </div>
                    <div className="text-xs text-gray-600">Non-Teaching</div>
                  </div>
                  <div className="text-center p-4 bg-purple-50 rounded-lg">
                    <div className="text-2xl font-bold text-purple-600">
                      {filteredStaff.length}
                    </div>
                    <div className="text-xs text-gray-600">
                      Filtered Results
                    </div>
                  </div>
                  <div className="text-center p-4 bg-orange-50 rounded-lg">
                    <div className="text-2xl font-bold text-orange-600">
                      {selectedDepartment === "All Departments"
                        ? totalDepartments
                        : 1}
                    </div>
                    <div className="text-xs text-gray-600">Department(s)</div>
                  </div>
                </div>

                {/* Faculty Details Table */}
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Name & Details
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Course & Department
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Contact Info
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Experience & Qualification
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Action
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {filteredStaff.map((staff) => (
                        <tr key={staff.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                                <Users className="w-5 h-5 text-blue-600" />
                              </div>
                              <div className="ml-4">
                                <div className="text-sm font-medium text-gray-900">
                                  {staff.name}
                                </div>
                                <div className="text-sm text-gray-500">
                                  {staff.employeeId}
                                </div>
                                <div className="text-sm text-gray-500">
                                  {staff.designation}
                                </div>
                                <span
                                  className={`inline-block px-2 py-1 rounded-full text-xs mt-1 ${
                                    staff.category === "Teaching"
                                      ? "bg-green-100 text-green-800"
                                      : "bg-blue-100 text-blue-800"
                                  }`}
                                >
                                  {staff.category}
                                </span>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="text-sm text-gray-900 font-medium">
                              {staff.course}
                            </div>
                            <div className="text-sm text-gray-500">
                              {staff.department}
                            </div>
                            {staff.subjects && (
                              <div className="mt-1">
                                <div className="text-xs text-gray-600">
                                  Subjects:
                                </div>
                                <div className="flex flex-wrap gap-1 mt-1">
                                  {staff.subjects
                                    .slice(0, 2)
                                    .map((subject, index) => (
                                      <span
                                        key={index}
                                        className="bg-green-100 text-green-800 px-1 py-0.5 rounded text-xs"
                                      >
                                        {subject}
                                      </span>
                                    ))}
                                  {staff.subjects.length > 2 && (
                                    <span className="text-xs text-gray-500">
                                      +{staff.subjects.length - 2} more
                                    </span>
                                  )}
                                </div>
                              </div>
                            )}
                          </td>
                          <td className="px-6 py-4">
                            <div className="text-sm text-gray-900">
                              {staff.contact}
                            </div>
                            <div className="text-sm text-gray-500">
                              {staff.email}
                            </div>
                            <div className="text-xs text-gray-500 mt-1">
                              Joined:{" "}
                              {new Date(staff.joiningDate).toLocaleDateString()}
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="text-sm text-gray-900">
                              {staff.experience} years
                            </div>
                            <div className="text-sm text-gray-500">
                              {staff.qualification}
                            </div>
                            <div className="text-sm font-medium text-green-600">
                              ₹{staff.salary.toLocaleString()}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm">
                            <button
                              onClick={() => setSelectedStaff(staff)}
                              className="text-blue-600 hover:text-blue-900 flex items-center gap-1"
                            >
                              <Eye className="w-4 h-4" />
                              View
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>

                  {filteredStaff.length === 0 && (
                    <div className="text-center py-8 text-gray-500">
                      No staff members found matching your criteria.
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Default Staff Directory View */}
          {activeView === "directory" && (
            <div className="bg-white rounded-lg border border-gray-200">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  Staff Directory
                </h2>
                <p className="text-gray-600 mb-6">
                  View and manage all staff members
                </p>

                {/* Search and Filters */}
                <div className="flex flex-col sm:flex-row gap-4 mb-6">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input
                      type="text"
                      placeholder="Search by name, employee ID, or designation..."
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                  <div>
                    <select
                      value={selectedDepartment}
                      onChange={(e) => setSelectedDepartment(e.target.value)}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="All Departments">All Departments</option>
                      {departments.map((dept) => (
                        <option key={dept} value={dept}>
                          {dept}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Staff Table */}
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        NAME
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        EMPLOYEE ID
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        DESIGNATION
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        DEPARTMENT
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        CONTACT
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        JOINING DATE
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        SUBJECTS
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {filteredStaff.map((staff) => (
                      <tr
                        key={staff.id}
                        className="hover:bg-gray-50 cursor-pointer"
                        onClick={() => setSelectedStaff(staff)}
                      >
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                              <Users className="w-4 h-4 text-blue-600" />
                            </div>
                            <div className="ml-4">
                              <div className="text-sm font-medium text-gray-900">
                                {staff.name}
                              </div>
                              <div className="text-sm text-gray-500">
                                {staff.category}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          {staff.employeeId}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {staff.designation}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm">
                            {staff.department}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {staff.contact}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {new Date(staff.joiningDate).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {staff.subjects ? (
                            <div className="flex flex-wrap gap-1">
                              {staff.subjects
                                .slice(0, 2)
                                .map((subject, index) => (
                                  <span
                                    key={index}
                                    className="bg-green-100 text-green-800 px-1 py-0.5 rounded text-xs"
                                  >
                                    {subject}
                                  </span>
                                ))}
                              {staff.subjects.length > 2 && (
                                <span className="text-xs text-gray-500">
                                  +{staff.subjects.length - 2} more
                                </span>
                              )}
                            </div>
                          ) : (
                            <span className="text-gray-400">-</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {filteredStaff.length === 0 && (
                  <div className="text-center py-8 text-gray-500">
                    No staff members found.
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Back to Directory Button */}
          {activeView !== "directory" && (
            <div className="mt-6">
              <button
                onClick={() => setActiveView("directory")}
                className="bg-gray-600 text-white px-6 py-3 rounded-lg hover:bg-gray-700"
              >
                ← Back to Staff Directory
              </button>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}