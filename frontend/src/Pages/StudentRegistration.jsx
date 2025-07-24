import { useState, useEffect } from 'react'
import Layout from '../components/Layout'
import { CheckCircle, AlertCircle, Users, Download, Upload, FileText, Image as ImageIcon } from 'lucide-react'
import * as XLSX from 'xlsx'
import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'

const StudentRegistration = () => {
  const [file, setFile] = useState(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [results, setResults] = useState({
    valid: [],
    invalid: []
  })
  const [activeTab, setActiveTab] = useState('import')
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBatch, setSelectedBatch] = useState('all');
  const [selectedDept, setSelectedDept] = useState('all');
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState('');
  const [selectedReportDept, setSelectedReportDept] = useState('all');
  const [selectedReportStartYear, setSelectedReportStartYear] = useState('');
  const [selectedReportEndYear, setSelectedReportEndYear] = useState('');

  const batches = Array.from(new Set(students.map(s => s.batch))).sort();
  const departments = Array.from(new Set(students.map(s => s.course))).sort();

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const res = await fetch('http://127.0.0.1:5000/api/students/');
        const data = await res.json();
        setStudents(data);
      } catch (e) {
        console.error('Failed to fetch students:', e);
      }
    };
    fetchStudents();
  }, []);

  const handleFileChange = (e) => {
    setFile(e.target.files[0])
    setResults({ valid: [], invalid: [] })
  }

  const handleDownloadTemplate = () => {
    const headers = [
      'Register Number',
      'Student Name',
      'Admission Date',
      'Batch',
      'Course',
      'Section',
      'Semester',
      'Student Category',
      'Admission Type',
      'Year Joined',
      'Application No',
      'Roll No',
      'Residential Type',
      'Gender',
      'Date of Birth',
      'Nationality',
      'Religion',
      'Community',
      'Address',
      'Native Place',
      'City',
      'Pin Code',
      'Phone',
      'Mobile',
      'Father Name',
      'Father Occupation',
      'Mother Name',
      'Blood Group',
      'Father Income',
      'First Graduate',
      'ID Mark 1',
      'ID Mark 2',
      'Aadhar No',
      'Email',
      'Photo URL'
    ];
    const csvContent = headers.map(header => `"${header}"`).join(',');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.setAttribute('hidden', '');
    a.setAttribute('href', url);
    a.setAttribute('download', 'student_registration_template.csv');
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const readExcelFile = async (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      
      reader.onload = (e) => {
        try {
          const data = e.target.result
          
          if (file.name.toLowerCase().endsWith('.csv')) {
            const text = data
            const lines = text.split('\n')
            if (lines.length > 0) {
              const headers = lines[0].split(',').map(h => h.replace(/"/g, '').trim())
              const rows = lines.slice(1).filter(line => line.trim())
              
              const data = rows.map(row => {
                const cells = row.split(',').map(cell => cell.replace(/"/g, '').trim())
                const obj = {}
                headers.forEach((header, index) => {
                  obj[header] = cells[index] || ''
                })
                return obj
              })
              
              resolve(data)
            } else {
              resolve([])
            }
          } 
          else if (file.name.toLowerCase().endsWith('.xlsx')) {
            const workbook = XLSX.read(data, { type: 'array' })
            const firstSheet = workbook.Sheets[workbook.SheetNames[0]]
            const jsonData = XLSX.utils.sheet_to_json(firstSheet, { defval: '' })
            resolve(jsonData)
          } else {
            reject(new Error('Please upload a CSV or Excel (.xlsx) file'))
          }
        } catch (error) {
          reject(new Error(`Failed to read file: ${error.message}`))
        }
      }

      reader.onerror = () => {
        reject(new Error('Failed to read file'))
      }

      if (file.name.toLowerCase().endsWith('.csv')) {
        reader.readAsText(file)
      } else {
        reader.readAsArrayBuffer(file)
      }
    })
  }

  const validateStudentData = (data) => {
    const valid = [];
    const invalid = [];
    data.forEach((row, index) => {
      const errors = [];
      if (!row['Register Number']) {
        errors.push('Register Number is required');
      }
      if (!row['Student Name'] || String(row['Student Name']).length > 50) {
        errors.push('Student Name is required and must be less than 50 characters');
      }
      if (!row['Email'] || !String(row['Email']).includes('@')) {
        errors.push('Valid email is required');
      }
      if (!row['Mobile'] || !/^\d{10}$/.test(String(row['Mobile']).replace(/\D/g, ''))) {
        errors.push('Valid 10-digit mobile number is required');
      }
      if (!row['Course']) {
        errors.push('Course is required');
      }
      if (!row['Batch']) {
        errors.push('Batch is required');
      }
      if (!row['Roll No']) {
        errors.push('Roll Number is required');
      }
      if (!row['Admission Date']) {
        errors.push('Admission Date is required');
      }
      if (!row['Gender'] || !['Male', 'Female', 'Other'].includes(row['Gender'])) {
        errors.push('Gender must be Male, Female, or Other');
      }
      if (!row['Semester'] || !['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'].includes(row['Semester'])) {
        errors.push('Semester must be I, II, III, IV, V, VI, VII, or VIII');
      }
      // Only validate the fields present in the sample template
      if (errors.length > 0) {
        invalid.push({ row: index + 2, errors });
      } else {
        valid.push(row);
      }
    });
    return { valid, invalid };
  };

  const processFile = async () => {
    if (!file) return

    setIsProcessing(true)
    setResults({ valid: [], invalid: [] })
    
    try {
      const data = await readExcelFile(file)
      
      if (!data || data.length === 0) {
        setResults({
          valid: [],
          invalid: [{
            row: 1,
            errors: ['No data found in the uploaded file. Please check your file and try again.']
          }]
        })
        setIsProcessing(false)
        return
      }

      const validationResults = validateStudentData(data)
      setResults(validationResults)
    } catch (error) {
      setResults({
        valid: [],
        invalid: [{
          row: 1,
          errors: [`Error processing file: ${error.message}`]
        }]
      })
    } finally {
      setIsProcessing(false)
    }
  }

  const handleImport = async () => {
    if (!results || !results.valid || results.valid.length === 0) {
      alert('No valid data to import');
      return;
    }
    try {
      const importedStudents = results.valid.map((studentData, index) => ({
        id: `${Date.now()}_${index}_${Math.random().toString(36).substr(2, 9)}`,
        registerNumber: studentData['Register Number'],
        studentName: studentData['Student Name'],
        admissionDate: studentData['Admission Date'],
        batch: studentData['Batch'],
        course: studentData['Course'],
        section: studentData['Section'],
        semester: studentData['Semester'],
        studentCategory: studentData['Student Category'],
        admissionType: studentData['Admission Type'],
        yearJoined: studentData['Year Joined'],
        applicationNo: studentData['Application No'],
        rollNo: studentData['Roll No'],
        residentialType: studentData['Residential Type'],
        gender: studentData['Gender'],
        dateOfBirth: studentData['Date of Birth'],
        nationality: studentData['Nationality'],
        religion: studentData['Religion'],
        community: studentData['Community'],
        address: studentData['Address'],
        nativePlace: studentData['Native Place'],
        city: studentData['City'],
        pinCode: studentData['Pin Code'],
        phone: studentData['Phone'],
        mobile: studentData['Mobile'],
        fatherName: studentData['Father Name'],
        fatherOccupation: studentData['Father Occupation'],
        motherName: studentData['Mother Name'],
        bloodGroup: studentData['Blood Group'],
        fatherIncome: studentData['Father Income'],
        firstGraduate: studentData['First Graduate'],
        idMark1: studentData['ID Mark 1'],
        idMark2: studentData['ID Mark 2'],
        aadharNo: studentData['Aadhar No'],
        email: studentData['Email'],
        photoUrl: studentData['Photo URL'] || '',
        registrationDate: new Date().toISOString().split('T')[0],
        status: 'active',
      }));

      for (const student of importedStudents) {
        await fetch('http://127.0.0.1:5000/api/students/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(student)
        });
      }

      alert(`Successfully imported ${results.valid.length} students!`);
      setFile(null);
      setResults({ valid: [], invalid: [] });
      const res = await fetch('http://127.0.0.1:5000/api/students/');
      const studentsFromBackend = await res.json();
      setStudents(studentsFromBackend);
    } catch (error) {
      console.error('Error importing students:', error);
      alert('Failed to import students. Please try again.');
    }
  };

  const getImageBase64 = async (url) => {
    try {
      const response = await fetch(url);
      const blob = await response.blob();
      return await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(blob);
      });
    } catch (e) {
      return null;
    }
  };

  const downloadPDF = async (studentOrBatch, filename, isBatch = false) => {
    const doc = new jsPDF();

    if (!isBatch) {
      doc.setFontSize(18);
      doc.text('Student Details Report', 105, 15, { align: 'center' });

      // Add photo if available (base64 or URL)
      let photo = studentOrBatch.photoUrl;
      if (photo) {
        if (photo.startsWith('data:image')) {
          doc.addImage(photo, 'PNG', 150, 20, 40, 40);
        } else if (photo.startsWith('http')) {
          const base64 = await getImageBase64(photo);
          if (base64) {
            doc.addImage(base64, 'PNG', 150, 20, 40, 40);
          }
        }
      }

      doc.setFontSize(12);
      let y = 30;
      doc.text(`Name: ${studentOrBatch.studentName}`, 10, y); y += 8;
      doc.text(`Register Number: ${studentOrBatch.registerNumber}`, 10, y); y += 8;
      doc.text(`Roll No: ${studentOrBatch.rollNo}`, 10, y); y += 8;
      doc.text(`Course: ${studentOrBatch.course}`, 10, y); y += 8;
      doc.text(`Batch: ${studentOrBatch.batch}`, 10, y); y += 8;
      doc.text(`Semester: ${studentOrBatch.semester}`, 10, y); y += 8;
      doc.text(`Section: ${studentOrBatch.section}`, 10, y); y += 8;
      doc.text(`Gender: ${studentOrBatch.gender}`, 10, y); y += 8;
      doc.text(`Date of Birth: ${studentOrBatch.dateOfBirth}`, 10, y); y += 8;
      doc.text(`Admission Date: ${studentOrBatch.admissionDate}`, 10, y); y += 12;

      doc.setFontSize(14);
      doc.text('Personal Details', 10, y); y += 6;
      doc.setFontSize(12);
      autoTable(doc, {
        startY: y,
        head: [['Father Name', 'Mother Name', 'Address', 'City', 'Mobile', 'Email', 'Blood Group', 'Aadhar No']],
        body: [[
          studentOrBatch.fatherName, studentOrBatch.motherName, studentOrBatch.address, studentOrBatch.city,
          studentOrBatch.mobile, studentOrBatch.email, studentOrBatch.bloodGroup, studentOrBatch.aadharNo
        ]],
        styles: { fontSize: 10 },
        headStyles: { fillColor: [41, 128, 185] }
      });
      y = doc.lastAutoTable.finalY + 8;

      doc.setFontSize(14);
      doc.text('Academic Details', 10, y); y += 6;
      doc.setFontSize(12);
      autoTable(doc, {
        startY: y,
        head: [['Student Category', 'Admission Type', 'First Graduate', 'ID Mark 1', 'ID Mark 2']],
        body: [[
          studentOrBatch.studentCategory, studentOrBatch.admissionType, studentOrBatch.firstGraduate,
          studentOrBatch.idMark1, studentOrBatch.idMark2
        ]],
        styles: { fontSize: 10 },
        headStyles: { fillColor: [41, 128, 185] }
      });

      doc.save(filename);
    } else {
      // Batch/Dept/Year report
      doc.setFontSize(18);
      doc.text(`Report: ${studentOrBatch.title}`, 10, 15);
      doc.setFontSize(12);
      doc.text(`Total Students: ${studentOrBatch.students.length}`, 10, 25);

      const tableColumn = [
        'Reg No', 'Name', 'Roll No', 'Course', 'Sem', 'Gender', 'Mobile', 'Email'
      ];
      const tableRows = studentOrBatch.students.map(s => [
        s.registerNumber,
        s.studentName,
        s.rollNo,
        s.course,
        s.semester,
        s.gender,
        s.mobile,
        s.email
      ]);

      autoTable(doc, {
        head: [tableColumn],
        body: tableRows,
        startY: 35,
        styles: { fontSize: 10 },
        headStyles: { fillColor: [41, 128, 185] },
        alternateRowStyles: { fillColor: [245, 245, 245] }
      });

      doc.save(filename);
    }
  };

  const handleDeleteStudent = async (studentId) => {
    console.log('Attempting to delete student with ID:', studentId);
    if (window.confirm('Are you sure you want to delete this student?')) {
      try {
        await fetch(`http://127.0.0.1:5000/api/students/${studentId}`, {
          method: 'DELETE'
        });
        const res = await fetch('http://127.0.0.1:5000/api/students/');
        const students = await res.json();
        setStudents(students);
        console.log('Student deleted successfully. Remaining students:', students.length);
      } catch (error) {
        console.error('Error deleting student:', error);
        alert('Failed to delete student. Please try again.');
      }
    }
  };

  const filteredStudents = students.filter(student => {
    const matchesSearch =
      student.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      String(student.registerNumber).toLowerCase().includes(searchTerm.toLowerCase());
    const matchesBatch = selectedBatch === 'all' || student.batch === selectedBatch;
    const matchesDept = selectedDept === 'all' || student.course === selectedDept;
    
    return matchesSearch && matchesBatch && matchesDept;
  });

  return (
    <Layout>
      <div className="p-6">
        {/* Page Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Student Registration</h1>
          <p className="text-gray-600">
            Import comprehensive student data from CSV/Excel files with photos
          </p>
        </div>

        {/* Notice about file format */}
        <div className="bg-white rounded-lg shadow border p-6 mb-6">
          <h3 className="font-semibold text-blue-600 mb-4">📁 File Format Notice</h3>
          <p className="text-gray-700">
            Now supporting <strong>CSV and Excel (.xlsx) files</strong>. Include photo URLs in the Photo URL column.
          </p>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-300 mb-6">
          <nav className="flex">
            <button
              onClick={() => setActiveTab('import')}
              className={`py-3 px-6 font-medium text-sm transition ${
                activeTab === 'import'
                  ? 'border-b-2 border-blue-600 text-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Import Students
            </button>
            <button
              onClick={() => setActiveTab('template')}
              className={`py-3 px-6 font-medium text-sm transition ${
                activeTab === 'template'
                  ? 'border-b-2 border-blue-600 text-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Download Template
            </button>
            <button
              onClick={() => setActiveTab('reports')}
              className={`py-3 px-6 font-medium text-sm transition ${
                activeTab === 'reports'
                  ? 'border-b-2 border-blue-600 text-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Generate Reports
            </button>
          </nav>
        </div>

        {activeTab === 'import' && (
          <div>
            {/* Upload Section */}
            <div className="card mb-6">
              <h2 className="text-xl font-semibold mb-4">Upload Student Data</h2>
              <p className="text-gray-600 mb-4">
                Choose a CSV or Excel file with your student data (include photo URLs if available)
              </p>
              <div className="mb-4">
                <input
                  type="file"
                  accept=".csv,.xlsx"
                  onChange={handleFileChange}
                  className="form-input"
                />
              </div>

              {file && (
                <p className="text-sm text-gray-600 mb-4">Selected: {file.name}</p>
              )}

              <div className="flex gap-4">
                <button
                  onClick={processFile}
                  disabled={!file || isProcessing}
                  className="btn btn-primary"
                >
                  {isProcessing ? 'Processing Your Data...' : 'Validate Data'}
                </button>
                <button
                  onClick={handleDownloadTemplate}
                  className="btn btn-secondary"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Template
                </button>
              </div>
            </div>

            {/* Results Section */}
            <div className="card">
              <h2 className="text-xl font-semibold mb-4">Validation Results</h2>
              
              {!results || (results.valid.length === 0 && results.invalid.length === 0) && (
                <p className="text-gray-600">
                  Upload your file with student data to see validation results
                </p>
              )}

              {results && results.valid.length > 0 && (
                <div>
                  <div className="flex items-center mb-4 text-green-600">
                    <CheckCircle className="w-5 h-5 mr-2" />
                    <span className="font-medium">
                      {results.valid.length} Valid Records From Your Data
                    </span>
                  </div>

                  {results.invalid.length > 0 && (
                    <div className="mb-4">
                      <div className="flex items-center mb-2 text-red-600">
                        <AlertCircle className="w-5 h-5 mr-2" />
                        <span className="font-medium">
                          {results.invalid.length} Invalid Records Need Correction
                        </span>
                      </div>
                      <div className="bg-gray-100 p-4 rounded">
                        {results.invalid.map((error, index) => (
                          <div key={index} className="text-sm text-red-600">
                            Row {error.row}: {error.errors.join(', ')}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {results.valid.length > 0 && (
                    <button
                      onClick={handleImport}
                      className="btn btn-primary"
                    >
                      Import {results.valid.length} Students to System
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'template' && (
          <div className="card">
            <h2 className="text-xl font-semibold mb-4">Download CSV Template</h2>
            <p className="text-gray-600 mb-4">
              Download the CSV template with column headers only. Fill it with your actual student data.
            </p>
            <div className="bg-gray-100 p-4 rounded mb-6">
              <h3 className="font-semibold mb-2">⚠️ Important Notes</h3>
              <ul className="text-gray-700">
                <li>• Template contains only column headers (no sample data)</li>
                <li>• Fill with your actual student information</li>
                <li>• Save as CSV or Excel format for upload</li>
                <li>• Include photo URLs in the Photo URL column if available</li>
              </ul>
            </div>
            <div className="bg-gray-50 p-4 rounded mb-6">
              <h4 className="font-semibold mb-2">Required Columns (35 fields):</h4>
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div>• Register Number</div>
                <div>• Student Name (max 50 chars)</div>
                <div>• Admission Date</div>
                <div>• Batch (e.g., 2022-2026)</div>
                <div>• Course (e.g., B.E CSE)</div>
                <div>• Section (A, B, C)</div>
                <div>• Semester (I-VIII)</div>
                <div>• Student Category</div>
                <div>• Admission Type</div>
                <div>• Year Joined</div>
                <div>• Application No</div>
                <div>• Roll No (e.g., 23CSEC03)</div>
                <div>• Residential Type</div>
                <div>• Gender (Male/Female/Other)</div>
                <div>• Date of Birth</div>
                <div>• Nationality</div>
                <div>• Religion</div>
                <div>• Community</div>
                <div>• Address</div>
                <div>• Native Place</div>
                <div>• City</div>
                <div>• Pin Code</div>
                <div>• Phone</div>
                <div>• Mobile (10 digits)</div>
                <div>• Father Name</div>
                <div>• Father Occupation</div>
                <div>• Mother Name</div>
                <div>• Blood Group</div>
                <div>• Father Income</div>
                <div>• First Graduate (Yes/No)</div>
                <div>• ID Mark 1</div>
                <div>• ID Mark 2</div>
                <div>• Aadhar No (12 digits)</div>
                <div>• Email (required)</div>
                <div>• Photo URL (optional)</div>
              </div>
            </div>

            <button
              onClick={handleDownloadTemplate}
              className="btn btn-primary"
            >
              <Download className="w-4 h-4 mr-2" />
              Download CSV Template (Headers Only)
            </button>
          </div>
        )}

        {activeTab === 'reports' && (
          <div className="card">
            <h2 className="text-xl font-semibold mb-6">Generate Reports</h2>
            
            {students.length === 0 ? (
              <p className="text-gray-600">
                No student data available to generate reports. Please import data first.
              </p>
            ) : (
              <div>
                {/* Individual Student Reports */}
                <div className="border-b pb-6 mb-6">
                  <h3 className="text-lg font-semibold mb-4">
                    Individual Student Reports
                  </h3>
                  <div className="flex gap-4">
                    <select
                      value={selectedStudent}
                      onChange={(e) => setSelectedStudent(e.target.value)}
                      className="form-input flex-1"
                    >
                      <option value="">Select a student</option>
                      {students.map((student) => (
                        <option key={student.id} value={student.registerNumber}>
                          {student.studentName} ({student.registerNumber})
                        </option>
                      ))}
                    </select>
                    <button
                      onClick={async () => {
                        if (selectedStudent) {
                          const student = students.find(s => String(s.registerNumber) === String(selectedStudent));
                          if (student) {
                            await downloadPDF(student, `student_${selectedStudent}_report.pdf`);
                          } else {
                            alert('Could not find the selected student.');
                          }
                        }
                      }}
                      disabled={!selectedStudent}
                      className="btn btn-primary"
                    >
                      Generate Student Report
                    </button>
                  </div>
                </div>

                {/* Batch Reports */}
                <div className="border-b pb-6 mb-6">
                  <h3 className="text-lg font-semibold mb-4">
                    Batch-wise Reports
                  </h3>
                  <div className="flex gap-4">
                    <select className="form-input flex-1">
                      <option>Select a batch</option>
                      {[...new Set(students.map(s => s.batch))].map(batch => (
                        <option key={batch} value={batch}>{batch}</option>
                      ))}
                    </select>
                    <button
                      onClick={() => {
                        const select = document.querySelectorAll('select')[1]
                        const batch = select.value
                        if (batch !== 'Select a batch') {
                          const studentsInBatch = students.filter(s => s.batch === batch)
                          if (studentsInBatch.length > 0) {
                            downloadPDF({ title: `Batch ${batch}`, students: studentsInBatch }, `batch_${batch}_report.pdf`, true)
                          } else {
                            alert('No students found in the selected batch.')
                          }
                        }
                      }}
                      className="btn btn-primary"
                    >
                      Generate Batch Report
                    </button>
                  </div>
                </div>

                {/* Department/Year Range Reports */}
                <div>
                  <h3 className="text-lg font-semibold mb-4">
                    Department/Year Range Reports
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                    <select
                      value={selectedReportDept}
                      onChange={(e) => setSelectedReportDept(e.target.value)}
                      className="form-input"
                    >
                      <option value="all">All Departments</option>
                      {departments.map(dept => (
                        <option key={dept} value={dept}>{dept}</option>
                      ))}
                    </select>
                    <input
                      type="number"
                      placeholder="Start Year (e.g., 2020)"
                      value={selectedReportStartYear}
                      onChange={(e) => setSelectedReportStartYear(e.target.value)}
                      className="form-input"
                    />
                    <input
                      type="number"
                      placeholder="End Year (e.g., 2024)"
                      value={selectedReportEndYear}
                      onChange={(e) => setSelectedReportEndYear(e.target.value)}
                      className="form-input"
                    />
                    <button
                      onClick={() => {
                        let filtered = students;
                        if (selectedReportDept !== 'all') {
                          filtered = filtered.filter(s => s.course === selectedReportDept);
                        }
                        if (selectedReportStartYear || selectedReportEndYear) {
                          filtered = filtered.filter(s => {
                            const studentYear = parseInt(String(s.yearJoined).slice(0, 4));
                            if (selectedReportStartYear && selectedReportEndYear) {
                              return studentYear >= parseInt(selectedReportStartYear) && studentYear <= parseInt(selectedReportEndYear);
                            } else if (selectedReportStartYear) {
                              return studentYear >= parseInt(selectedReportStartYear);
                            } else if (selectedReportEndYear) {
                              return studentYear <= parseInt(selectedReportEndYear);
                            }
                            return true;
                          });
                        }
                        
                        if (filtered.length > 0) {
                          const title = `${selectedReportDept !== 'all' ? selectedReportDept : 'All Departments'}_${selectedReportStartYear || 'All'}_to_${selectedReportEndYear || 'All'}`;
                          downloadPDF({ title, students: filtered }, `report_${title}.pdf`, true);
                        } else {
                          alert('No students found for the selected criteria.');
                        }
                      }}
                      className="btn btn-primary"
                    >
                      Generate Report
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Current Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <div className="card text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">{students.length}</div>
            <div className="text-gray-600">Students</div>
          </div>
          <div className="card text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">
              {students.filter(s =>
                s.photoUrl &&
                (s.photoUrl.startsWith('data:image') || s.photoUrl.startsWith('http'))
              ).length}
            </div>
            <div className="text-gray-600">With Photos</div>
          </div>
          <div className="card text-center">
            <div className="text-sm text-gray-600 mb-2">Real data uploaded by users</div>
          </div>
          
          {students.length === 0 && (
            <div className="text-center py-8 text-gray-600">
              🏁 System is empty and ready for your data! Upload your file to get started.
            </div>
          )}
        </div>

        {/* Manage Students */}
        <div className="card mt-8">
          <h2 className="text-xl font-semibold mb-4">Manage Students</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <input
              type="text"
              placeholder="Search by name or register number"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="form-input"
            />
            <select
              value={selectedBatch}
              onChange={(e) => setSelectedBatch(e.target.value)}
              className="form-input"
            >
              <option value="all">All Batches</option>
              {batches.map(batch => (
                <option key={batch} value={batch}>{batch}</option>
              ))}
            </select>
            <select
              value={selectedDept}
              onChange={(e) => setSelectedDept(e.target.value)}
              className="form-input"
            >
              <option value="all">All Departments</option>
              {departments.map(dept => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </select>
          </div>
          
          {filteredStudents.length === 0 ? (
            <p className="text-gray-600">No students to display.</p>
          ) : (
            <div className="overflow-auto">
              <table className="table">
                <thead>
                  <tr>
                    <th>Reg No</th>
                    <th>Name</th>
                    <th>Batch</th>
                    <th>Department</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredStudents.map((student) => (
                    <tr key={student.id}>
                      <td>{student.registerNumber}</td>
                      <td>{student.studentName}</td>
                      <td>{student.batch}</td>
                      <td>{student.course}</td>
                      <td>
                        <button
                          onClick={() => handleDeleteStudent(student._id)}
                          className="text-red-600 hover:text-gray-900"
                          data-student-id={student.id}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </Layout>
  )
}

export default StudentRegistration