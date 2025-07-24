import { useState, useEffect } from "react";
import Layout from "../components/Layout";
import {
  CheckCircle,
  AlertCircle,
  BookOpen,
  Download,
  Upload,
  Users,
  FileText,
  BarChart3,
} from "lucide-react";
import { storage } from "../utils/Storage.js";
import * as XLSX from "xlsx";
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

const CourseRegistration = () => {
  const [file, setFile] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [results, setResults] = useState(null);
  const [activeTab, setActiveTab] = useState("import");
  const [courses, setCourses] = useState(() => {
    try {
      return storage.getCourses();
    } catch (e) {
      console.error("Error loading courses:", e);
      return [];
    }
  });

  const [students, setStudents] = useState(() => {
    try {
      return storage.getStudents();
    } catch (e) {
      console.error("Error loading students:", e);
      return [];
    }
  });

  // New state for organized students
  const [organizedStudents, setOrganizedStudents] = useState({});
  const [selectedBatch, setSelectedBatch] = useState("all");
  const [selectedDepartment, setSelectedDepartment] = useState("all");
  const [selectedSemester, setSelectedSemester] = useState("all");

  // Refresh data when component mounts or when data changes
  useEffect(() => {
    const refreshData = () => {
      try {
        setStudents(storage.getStudents());
        setCourses(storage.getCourses());
      } catch (e) {
        console.error("Error refreshing data:", e);
      }
    };

    refreshData();

    // Set up interval to refresh data periodically
    const interval = setInterval(refreshData, 1000);
    return () => clearInterval(interval);
  }, []);

  // Organize students by batch, department, course, and semester
  useEffect(() => {
    const organizeStudents = () => {
      const organized = {};

      students.forEach((student) => {
        const batch = student.batch || "Unknown Batch";
        const department = student.course || "Unknown Department";
        const semester = student.semester || "Unknown Semester";

        if (!organized[batch]) {
          organized[batch] = {};
        }
        if (!organized[batch][department]) {
          organized[batch][department] = {};
        }
        if (!organized[batch][department][semester]) {
          organized[batch][department][semester] = [];
        }

        organized[batch][department][semester].push(student);
      });

      setOrganizedStudents(organized);
    };

    organizeStudents();
  }, [students]);

  // Get unique batches, departments, and semesters
  const batches = Object.keys(organizedStudents).sort();
  const departments = Array.from(new Set(students.map((s) => s.course)))
    .filter(Boolean)
    .sort();
  const semesters = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];

  // Roman numeral conversion functions
  const numberToRoman = (num) => {
    const numberMap = {
      1: "I",
      2: "II",
      3: "III",
      4: "IV",
      5: "V",
      6: "VI",
      7: "VII",
      8: "VIII",
    };
    return numberMap[num] || "";
  };

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setResults(null);
  };

  const handleDownloadTemplate = () => {
    const headers = [
      "Course Code",
      "Course Name",
      "Credits",
      "Department",
      "Year Joined",
      "Semester",
      "Batch",
      "Year",
      "Type",
    ];
    const csvContent = headers.map((header) => `"${header}"`).join(",");
    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.setAttribute("hidden", "");
    a.setAttribute("href", url);
    a.setAttribute("download", "course_registration_template.csv");
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const readExcelFile = async (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();

      reader.onload = (e) => {
        try {
          const data = e.target.result;

          if (file.name.toLowerCase().endsWith(".csv")) {
            const text = data;
            const lines = text.split("\n");
            if (lines.length > 0) {
              const headers = lines[0]
                .split(",")
                .map((h) => h.replace(/"/g, "").trim());
              const rows = lines.slice(1).filter((line) => line.trim());

              const data = rows.map((row) => {
                const cells = row
                  .split(",")
                  .map((cell) => cell.replace(/"/g, "").trim());
                const obj = {};
                headers.forEach((header, index) => {
                  obj[header] = cells[index] || "";
                });
                return obj;
              });

              resolve(data);
            } else {
              resolve([]);
            }
          } else if (file.name.toLowerCase().endsWith(".xlsx")) {
            const workbook = XLSX.read(data, { type: "array" });
            const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
            const jsonData = XLSX.utils.sheet_to_json(firstSheet, {
              defval: "",
            });
            resolve(jsonData);
          } else {
            reject(new Error("Please upload a CSV or Excel (.xlsx) file"));
          }
        } catch (error) {
          reject(new Error(`Failed to read file: ${error.message}`));
        }
      };

      reader.onerror = () => {
        reject(new Error("Failed to read file"));
      };

      if (file.name.toLowerCase().endsWith(".csv")) {
        reader.readAsText(file);
      } else {
        reader.readAsArrayBuffer(file);
      }
    });
  };

  const validateCourseData = (data) => {
    const valid = [];
    const invalid = [];
    const existingCodes = courses.map((c) => c.courseCode.toLowerCase());
    data.forEach((row, index) => {
      const errors = [];
      if (!row["Course Code"]) {
        errors.push("Course Code is required");
      } else if (
        existingCodes.includes(String(row["Course Code"]).toLowerCase())
      ) {
        errors.push("Course Code already exists");
      }
      if (!row["Course Name"] || String(row["Course Name"]).length > 100) {
        errors.push(
          "Course Name is required and must be less than 100 characters",
        );
      }
      if (
        !row["Credits"] ||
        isNaN(parseInt(row["Credits"])) ||
        parseInt(row["Credits"]) <= 0
      ) {
        errors.push("Credits must be a positive number");
      }
      if (!row["Department"]) {
        errors.push("Department is required");
      }
      const yearJoined = String(row["Year Joined"]).trim();
      if (
        !yearJoined ||
        isNaN(parseInt(yearJoined)) ||
        parseInt(yearJoined) < 2020 ||
        parseInt(yearJoined) > 2030
      ) {
        errors.push("Year Joined must be a valid year between 2020 and 2030");
      }
      const semester = String(row["Semester"]).trim().toUpperCase();
      const validSemesters = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];
      if (!semester || !validSemesters.includes(semester)) {
        errors.push("Semester must be a Roman numeral from I to VIII");
      }
      if (!row["Batch"]) {
        errors.push("Batch is required");
      }
      if (!row["Year"]) {
        errors.push("Year is required");
      }
      if (!row["Type"]) {
        errors.push("Type is required");
      }
      if (errors.length > 0) {
        invalid.push({ row: index + 2, errors });
      } else {
        valid.push(row);
      }
    });
    return { valid, invalid };
  };

  const processFile = async () => {
    if (!file) return;

    setIsProcessing(true);

    try {
      const data = await readExcelFile(file);

      if (data.length === 0) {
        alert(
          "No data found in the uploaded file. Please check your file and try again.",
        );
        setIsProcessing(false);
        return;
      }

      const validationResults = validateCourseData(data);
      setResults(validationResults);
    } catch (error) {
      alert(`Error processing file: ${error.message}`);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleImport = () => {
    if (results && results.valid.length > 0) {
      results.valid.forEach((courseData, index) => {
        const course = {
          id: `${Date.now()}_${index}_${Math.random().toString(36).substr(2, 9)}`,
          courseCode: courseData["Course Code"],
          courseName: courseData["Course Name"],
          credits: parseInt(courseData["Credits"]),
          department: courseData["Department"],
          yearJoined: parseInt(courseData["Year Joined"]),
          semester: courseData["Semester"].toUpperCase(),
          batch: courseData["Batch"],
          year: courseData["Year"],
          type: courseData["Type"],
          registrationDate: new Date().toISOString().split("T")[0],
          status: "active",
        };
        storage.addCourse(course);
      });
      alert(
        `Successfully imported ${results.valid.length} courses! Courses are now mapped to eligible students.`,
      );
      setFile(null);
      setResults(null);
      setCourses(storage.getCourses());
      setStudents(storage.getStudents());
    }
  };

  // Enhanced mapping function
  const getFilteredStudents = (course) => {
    const matchedStudents = students.filter((student) => {
      // Match department/course - flexible matching
      let deptMatch = false;
      if (student.course && course.department) {
        const studentCourse = String(student.course).toLowerCase().trim();
        const courseDept = String(course.department).toLowerCase().trim();
        deptMatch =
          studentCourse === courseDept ||
          studentCourse.includes(courseDept) ||
          courseDept.includes(studentCourse);
      }

      // Match year joined - flexible year matching
      let yearMatch = false;
      if (student.yearJoined && course.yearJoined) {
        let studentYear;

        // Extract year from different formats
        if (typeof student.yearJoined === "string") {
          // Try to extract 4-digit year from string
          const yearMatch = student.yearJoined.match(/\d{4}/);
          studentYear = yearMatch ? parseInt(yearMatch[0]) : null;
        } else {
          studentYear = parseInt(student.yearJoined);
        }

        if (studentYear) {
          yearMatch = studentYear === course.yearJoined;
        }
      }

      // Match semester - flexible semester matching
      let semesterMatch = false;
      if (student.semester && course.semester) {
        const courseSemester = String(course.semester).toUpperCase().trim();
        const studentSemester = String(student.semester).toUpperCase().trim();

        // Direct match
        if (studentSemester === courseSemester) {
          semesterMatch = true;
        }
        // Convert number to Roman
        else if (!isNaN(parseInt(studentSemester))) {
          const studentSemesterRoman = numberToRoman(parseInt(studentSemester));
          semesterMatch = studentSemesterRoman === courseSemester;
        }
        // Convert Roman to number and back
        else if (!isNaN(parseInt(courseSemester))) {
          const courseSemesterRoman = numberToRoman(parseInt(courseSemester));
          semesterMatch = studentSemester === courseSemesterRoman;
        }
      }

      return deptMatch && yearMatch && semesterMatch;
    });

    return matchedStudents;
  };

  // Generate detailed hall ticket PDF in Velammal College format
  const generateDetailedMappingReport = async () => {
    try {
      if (!students?.length) {
        alert("No students found in the system.");
        return;
      }
      if (!courses?.length) {
        alert("No courses found in the system.");
        return;
      }

      const doc = new jsPDF();
      const logoUrl = "/logo.png"; // Place your logo in public/logo.png
      const collegeName = "Velammal College of Engineering and Technology";
      const collegeSubtitle = "(Autonomous)";
      const collegeAddr = "Viraganoor, Madurai - 625 009.";
      const regulation = "2021";
      const formTitle = "COURSE REGISTRATION FORM";

      let filteredStudents = students;
      if (selectedBatch !== "all") filteredStudents = filteredStudents.filter(s => s.batch === selectedBatch);
      if (selectedDepartment !== "all") filteredStudents = filteredStudents.filter(s => s.course === selectedDepartment);
      if (selectedSemester !== "all") filteredStudents = filteredStudents.filter(s => s.semester === selectedSemester);

      if (!filteredStudents.length) {
        alert("No students found for the selected filters.");
        return;
      }

      // Helper to get base64 image
      const getBase64Image = async (url) => {
        try {
          const res = await fetch(url);
          const blob = await res.blob();
          return await new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onloadend = () => resolve(reader.result);
            reader.onerror = reject;
            reader.readAsDataURL(blob);
          });
        } catch {
          return null;
        }
      };

      for (let i = 0; i < filteredStudents.length; i++) {
        const student = filteredStudents[i];
        // Use the same flexible mapping as dashboard
        const mappedCourses = courses.filter(course => {
          // Flexible department/course match
          let deptMatch = false;
          if (student.course && course.department) {
            const studentCourse = String(student.course).toLowerCase().trim();
            const courseDept = String(course.department).toLowerCase().trim();
            deptMatch =
              studentCourse === courseDept ||
              studentCourse.includes(courseDept) ||
              courseDept.includes(studentCourse);
          }
          // Flexible year match
          let yearMatch = false;
          if (student.yearJoined && course.yearJoined) {
            let studentYear;
            if (typeof student.yearJoined === "string") {
              const yearMatch = student.yearJoined.match(/\d{4}/);
              studentYear = yearMatch ? parseInt(yearMatch[0]) : null;
            } else {
              studentYear = parseInt(student.yearJoined);
            }
            if (studentYear) {
              yearMatch = studentYear === course.yearJoined;
            }
          }
          // Flexible semester match
          let semesterMatch = false;
          if (student.semester && course.semester) {
            const courseSemester = String(course.semester).toUpperCase().trim();
            const studentSemester = String(student.semester).toUpperCase().trim();
            if (studentSemester === courseSemester) {
              semesterMatch = true;
            } else if (!isNaN(parseInt(studentSemester))) {
              const studentSemesterRoman = numberToRoman(parseInt(studentSemester));
              semesterMatch = studentSemesterRoman === courseSemester;
            } else if (!isNaN(parseInt(courseSemester))) {
              const courseSemesterRoman = numberToRoman(parseInt(courseSemester));
              semesterMatch = studentSemester === courseSemesterRoman;
            }
          }
          return deptMatch && yearMatch && semesterMatch;
        });
        if (i > 0) doc.addPage();

        // Centered Header: Logo and College Name
        let centerX = 105;
        try {
          const img = new Image();
          img.src = logoUrl;
          await new Promise((resolve, reject) => {
            img.onload = resolve;
            img.onerror = reject;
            setTimeout(reject, 3000);
          });
          doc.addImage(img, "PNG", centerX - 20, 10, 20, 20);
        } catch (e) {
          doc.setFontSize(8);
          doc.text("LOGO", centerX - 10, 22);
        }
        doc.setFontSize(16);
        doc.setFont("helvetica", "bold");
        doc.text(collegeName, centerX, 22, { align: 'center' });
        doc.setFontSize(12);
        doc.text(collegeSubtitle, centerX, 29, { align: 'center' });
        doc.setFontSize(10);
        doc.setFont("helvetica", "normal");
        doc.text(collegeAddr, centerX, 35, { align: 'center' });

        // Form Title in a bordered box
        doc.setLineWidth(0.5);
        doc.rect(15, 40, 180, 12, "S");
        doc.setFontSize(12);
        doc.setFont("helvetica", "bold");
        doc.text(formTitle, centerX, 48, { align: 'center' });

        // Student Details Table (2 rows, 4 columns)
        const detailsBody = [
          [
            { content: "NAME OF THE CANDIDATE", styles: { fontStyle: 'bold' } },
            { content: "REGULAR SEMESTER", styles: { fontStyle: 'bold' } },
            { content: "REGISTER NUMBER", styles: { fontStyle: 'bold' } },
            { content: "REGULATION", styles: { fontStyle: 'bold' } }
          ],
          [
            { content: student.studentName || '', styles: { fontStyle: 'bold' } },
            { content: student.semester || '', styles: { fontStyle: 'bold' } },
            { content: student.registerNumber || '', styles: { fontStyle: 'bold' } },
            { content: regulation, styles: { fontStyle: 'bold' } }
          ],
          [
            { content: "PROGRAMME NAME", styles: { fontStyle: 'bold' } },
            { content: "DOB", styles: { fontStyle: 'bold' } },
            { content: "ROLL NUMBER", styles: { fontStyle: 'bold' } },
            { content: "PHOTO", styles: { fontStyle: 'bold' } }
          ],
          [
            { content: student.course || '', styles: { fontStyle: 'bold' } },
            { content: student.dateOfBirth || '', styles: { fontStyle: 'bold' } },
            { content: student.rollNo || '', styles: { fontStyle: 'bold' } },
            { content: '', styles: { fontStyle: 'bold' } }
          ]
        ];
        autoTable(doc, {
          startY: 55,
          body: detailsBody,
          theme: 'grid',
          styles: { fontSize: 11, halign: 'left', cellPadding: 2 },
          columnStyles: {
            0: { cellWidth: 50 },
            1: { cellWidth: 40 },
            2: { cellWidth: 50 },
            3: { cellWidth: 40 }
          }
        });
        // Draw photo outside the table, right-aligned
        if (student.photoUrl) {
          const base64 = await getBase64Image(student.photoUrl);
          if (base64) {
            doc.addImage(base64, 'JPEG', 165, 55, 30, 36);
          } else {
            doc.setFontSize(8);
            doc.text("PHOTO", 175, 75);
          }
        } else {
          doc.setFontSize(8);
          doc.text("PHOTO", 175, 75);
        }

        // Permanent Address/Contact Table
        autoTable(doc, {
          startY: doc.lastAutoTable.finalY + 2,
          body: [
            [
              { content: "PERMANENT ADDRESS", styles: { fontStyle: 'bold' } },
              { content: "Phone No :", styles: { fontStyle: 'bold' } },
              { content: "E-mail :", styles: { fontStyle: 'bold' } }
            ],
            [
              { content: student.address || '', styles: { fontStyle: 'normal' } },
              { content: student.mobile || '', styles: { fontStyle: 'normal' } },
              { content: student.email || '', styles: { fontStyle: 'normal' } }
            ]
          ],
          theme: 'grid',
          styles: { fontSize: 11, halign: 'left', cellPadding: 2 },
          columnStyles: {
            0: { cellWidth: 80 },
            1: { cellWidth: 40 },
            2: { cellWidth: 60 }
          }
        });

        // Course Table
        const tableRows = mappedCourses.map(c => [c.semester, c.courseCode, c.courseName]);
        autoTable(doc, {
          startY: doc.lastAutoTable.finalY + 6,
          head: [['Semester', 'Course Code', 'Course Name']],
          body: tableRows.length > 0 ? tableRows : [["-", "-", "-"]],
          theme: 'grid',
          styles: { fontSize: 11 },
          headStyles: { fillColor: [180, 180, 180], textColor: 20, fontStyle: 'bold' },
          columnStyles: {
            0: { cellWidth: 30 },
            1: { cellWidth: 50 },
            2: { cellWidth: 100 }
          }
        });
      }
      doc.save("course_student_mapping_report.pdf");
    } catch (err) {
      console.error("Error generating report:", err);
      alert("Error generating report: " + (err.message || "Unknown error occurred"));
    }
  };

  const handleDeleteCourse = (courseId) => {
    if (window.confirm("Are you sure you want to delete this course?")) {
      try {
        storage.deleteCourse(courseId);
        setCourses(storage.getCourses());
      } catch (error) {
        console.error("Error deleting course:", error);
        alert("Failed to delete course. Please try again.");
      }
    }
  };

  // Update the mapping stats calculation
  const mappingStats = courses.map((course) => {
    const eligibleStudents = getFilteredStudents(course);
    return {
      courseCode: course.courseCode,
      courseName: course.courseName,
      department: course.department,
      yearJoined: course.yearJoined,
      semester: course.semester,
      credits: course.credits,
      totalEligibleStudents: eligibleStudents.length,
      sampleStudents: eligibleStudents.slice(0, 3).map((s) => ({
        name: s.studentName || s.name,
        registerNumber: s.registerNumber || s.registrationNumber,
      })),
    };
  });

  // Download all mapped courses as PDF (one page per student)
  const handleDownloadAllMappedCourses = async () => {
    const doc = new jsPDF();
    const logoUrl = "/logo.png"; // Place your logo in public/logo.png or update the path
    const collegeName =
      "Velammal College of Engineering and Technology (Autonomous)";
    const collegeAddr = "Viraganoor, Madurai - 625 009.";
    const regulation = "2021"; // You can make this dynamic if needed
    const examTitle =
      "APPLICATION FOR THE END SEMESTER EXAMINATION - APR / MAY 2025";

    for (let i = 0; i < students.length; i++) {
      const student = students[i];
      // Find mapped courses for this student
      const mappedCourses = courses.filter(
        (course) =>
          course.batch === student.batch &&
          course.semester === student.semester &&
          course.department === student.course &&
          String(course.yearJoined) === String(student.yearJoined),
      );
      // Header
      if (i > 0) doc.addPage();
      // Logo
      try {
        const img = new Image();
        img.src = logoUrl;
        await new Promise((resolve) => {
          img.onload = resolve;
        });
        doc.addImage(img, "PNG", 10, 8, 25, 25);
      } catch (e) {
        /* ignore logo load errors */
      }
      doc.setFontSize(16);
      doc.text(collegeName, 40, 18);
      doc.setFontSize(11);
      doc.text(collegeAddr, 40, 25);
      doc.setLineWidth(0.5);
      doc.rect(5, 35, 200, 10, "S");
      doc.setFontSize(12);
      doc.text(examTitle, 15, 42);
      // Student details box
      doc.setFontSize(10);
      doc.rect(5, 45, 200, 40, "S");
      doc.text("NAME OF THE CANDIDATE", 8, 50);
      doc.text(String(student.studentName || ""), 8, 55);
      doc.text("REGULAR SEMESTER", 70, 50);
      doc.text(String(student.semester || ""), 70, 55);
      doc.text("REGISTER NUMBER", 120, 50);
      doc.text(String(student.registerNumber || ""), 120, 55);
      doc.text("REGULATION", 170, 50);
      doc.text(regulation, 170, 55);
      doc.text("PROGRAMME NAME", 8, 60);
      doc.text(String(student.course || ""), 8, 65);
      doc.text("DOB", 70, 60);
      doc.text(String(student.dateOfBirth || ""), 70, 65);
      doc.text("ROLL NUMBER", 120, 60);
      doc.text(String(student.rollNo || ""), 120, 65);
      // Permanent address, phone, email
      doc.text("PERMANENT ADDRESS", 8, 70);
      doc.text(String(student.address || ""), 8, 75);
      doc.text("Phone No :", 70, 70);
      doc.text(String(student.mobile || ""), 90, 70);
      doc.text("E-mail :", 70, 75);
      doc.text(String(student.email || ""), 90, 75);
      // Student photo
      if (student.photoUrl) {
        try {
          const res = await fetch(student.photoUrl);
          const blob = await res.blob();
          const reader = new FileReader();
          const base64 = await new Promise((resolve, reject) => {
            reader.onloadend = () => resolve(reader.result);
            reader.onerror = reject;
            reader.readAsDataURL(blob);
          });
          doc.addImage(base64, "PNG", 170, 60, 30, 30);
        } catch (e) {
          /* ignore photo load errors */
        }
      }
      // Table of courses
      const tableRows = mappedCourses.map((c) => [
        c.semester,
        c.courseCode,
        c.courseName,
      ]);
      autoTable(doc, {
        startY: 90,
        head: [["Semester", "Course Code", "Course Name"]],
        body: tableRows,
        styles: { fontSize: 10 },
        headStyles: { fillColor: [41, 128, 185] },
        columnStyles: {
          0: { cellWidth: 20 },
          1: { cellWidth: 40 },
          2: { cellWidth: 120 },
        },
      });
    }
    doc.save("course_mapping_report.pdf");
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Course Registration
          </h1>
          <p className="text-gray-600">
            Import course data and automatically map to students
          </p>
        </div>

        {/* Notice about file format */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <h3 className="font-semibold text-blue-800 mb-2">
            📚 Course Registration Notice
          </h3>
          <p className="text-blue-700 text-sm">
            Upload course data in <strong>CSV or Excel (.xlsx) format</strong>.
            Courses will automatically map to registered students based on
            Department, Year Joined, and Semester.
            <br />
            <strong>Mapping Logic:</strong> Department → Course, Year Joined →
            Student Year, Semester (Roman numerals) → Student Semester
          </p>
        </div>

        {/* Mapping Status Dashboard */}
        {courses.length > 0 && (
          <div className="bg-white rounded-lg border border-gray-200 p-6 mb-8">
            <h3 className="font-semibold text-gray-800 mb-4">
              🎯 Course-Student Mapping Status
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">
                  {courses.length}
                </div>
                <div className="text-sm text-gray-600">Total Courses</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">
                  {
                    mappingStats.filter(
                      (course) => course.totalEligibleStudents > 0,
                    ).length
                  }
                </div>
                <div className="text-sm text-gray-600">
                  Courses with Students
                </div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">
                  {mappingStats.reduce(
                    (total, course) => total + course.totalEligibleStudents,
                    0,
                  )}
                </div>
                <div className="text-sm text-gray-600">Total Mappings</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600">
                  {students.length}
                </div>
                <div className="text-sm text-gray-600">Available Students</div>
              </div>
            </div>

            {mappingStats.length > 0 && (
              <div>
                <h4 className="font-medium text-gray-700 mb-3">
                  Recent Course Mappings:
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {mappingStats.slice(0, 6).map((mapping, index) => (
                    <div key={index} className="bg-gray-50 rounded-lg p-4">
                      <div className="font-medium text-gray-900">
                        {mapping.courseCode}
                      </div>
                      <div className="text-sm text-gray-600 mb-2">
                        {mapping.courseName}
                      </div>
                      <div className="text-xs text-gray-500 mb-2">
                        {mapping.department} • {mapping.yearJoined} •{" "}
                        {mapping.semester}
                      </div>
                      <div className="flex justify-between items-center">
                        <span
                          className={`text-sm font-medium ${mapping.totalEligibleStudents > 0 ? "text-green-600" : "text-red-500"}`}
                        >
                          {mapping.totalEligibleStudents} students
                        </span>
                        <span className="text-xs text-gray-500">
                          {mapping.credits} credits
                        </span>
                      </div>
                      {mapping.sampleStudents.length > 0 && (
                        <div className="text-xs text-gray-600 mt-2">
                          {mapping.sampleStudents.map((s) => s.name).join(", ")}
                          {mapping.totalEligibleStudents > 3 &&
                            ` +${mapping.totalEligibleStudents - 3} more`}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Tabs */}
        <div className="bg-white rounded-lg border border-gray-200 mb-8">
          <div className="border-b border-gray-200">
            <nav className="flex">
              <button
                onClick={() => setActiveTab("import")}
                className={`py-3 px-6 font-medium text-sm transition ${
                  activeTab === "import"
                    ? "border-b-2 border-blue-600 text-blue-600"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                <Upload className="w-4 h-4 inline mr-2" />
                Import Courses
              </button>
              <button
                onClick={() => setActiveTab("mapping")}
                className={`py-3 px-6 font-medium text-sm transition ${
                  activeTab === "mapping"
                    ? "border-b-2 border-blue-600 text-blue-600"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                <Users className="w-4 h-4 inline mr-2" />
                Course Mapping
              </button>
              <button
                onClick={() => setActiveTab("template")}
                className={`py-3 px-6 font-medium text-sm transition ${
                  activeTab === "template"
                    ? "border-b-2 border-blue-600 text-blue-600"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                <Download className="w-4 h-4 inline mr-2" />
                Download Template
              </button>
            </nav>
          </div>

          {activeTab === "import" && (
            <div className="p-6">
              {/* Upload Section */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Upload Course Data
                </h3>
                <p className="text-gray-600 mb-4">
                  Choose a CSV or Excel file with course data
                </p>

                <input
                  type="file"
                  accept=".csv,.xlsx"
                  onChange={handleFileChange}
                  className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                />

                {file && (
                  <p className="text-sm text-gray-600 mt-2">
                    Selected: {file.name}
                  </p>
                )}

                <div className="flex gap-4 mt-4">
                  <button
                    onClick={processFile}
                    disabled={!file || isProcessing}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
                  >
                    {isProcessing ? "Processing..." : "Validate Data"}
                  </button>
                  <button
                    onClick={handleDownloadTemplate}
                    className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
                  >
                    <Download className="w-4 h-4 inline mr-2" />
                    Template
                  </button>
                  <button
                    onClick={handleDownloadAllMappedCourses}
                    className="btn btn-secondary mt-4"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Download All Mapped Courses
                  </button>
                </div>
              </div>

              {/* Results Section */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Validation Results
                </h3>

                {!results && (
                  <div className="text-center py-8 text-gray-500">
                    Upload and validate a file to see results
                  </div>
                )}

                {results && (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-green-600">
                      <CheckCircle className="w-5 h-5" />
                      <span className="font-medium">
                        {results.valid.length} Valid Records
                      </span>
                    </div>

                    {results.invalid.length > 0 && (
                      <div>
                        <div className="flex items-center gap-2 text-red-600 mb-2">
                          <AlertCircle className="w-5 h-5" />
                          <span className="font-medium">
                            {results.invalid.length} Invalid Records
                          </span>
                        </div>
                        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                          {results.invalid.map((error, index) => (
                            <div
                              key={index}
                              className="text-sm text-red-700 mb-1"
                            >
                              Row {error.row}: {error.errors.join(", ")}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {results.valid.length > 0 && (
                      <button
                        onClick={handleImport}
                        className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700"
                      >
                        Import {results.valid.length} Courses
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === "mapping" && (
            <div className="p-6">
              <h2 className="text-2xl font-bold mb-4">
                Course-Student Mapping
              </h2>
              <div className="flex flex-col md:flex-row gap-4 mb-6">
                <select
                  value={selectedBatch}
                  onChange={(e) => setSelectedBatch(e.target.value)}
                  className="form-input"
                >
                  <option value="all">All Batches</option>
                  {batches.map((batch) => (
                    <option key={batch} value={batch}>
                      {batch}
                    </option>
                  ))}
                </select>
                <select
                  value={selectedDepartment}
                  onChange={(e) => setSelectedDepartment(e.target.value)}
                  className="form-input"
                >
                  <option value="all">All Departments</option>
                  {departments.map((dept) => (
                    <option key={dept} value={dept}>
                      {dept}
                    </option>
                  ))}
                </select>
                <select
                  value={selectedSemester}
                  onChange={(e) => setSelectedSemester(e.target.value)}
                  className="form-input"
                >
                  <option value="all">All Semesters</option>
                  {semesters.map((sem) => (
                    <option key={sem} value={sem}>
                      {sem}
                    </option>
                  ))}
                </select>
              </div>
              <button
                onClick={async () => await generateDetailedMappingReport()}
                className="btn btn-primary mb-6 flex items-center gap-2"
              >
                <FileText className="w-5 h-5" />
                Generate Detailed Report
              </button>

              {/* Organized Course Mapping */}
              <div className="space-y-6">
                {batches.map((batch) => {
                  if (selectedBatch !== "all" && selectedBatch !== batch)
                    return null;

                  return (
                    <div key={batch} className="border rounded-lg p-4">
                      <h4 className="text-lg font-semibold mb-4">{batch}</h4>

                      {Object.entries(organizedStudents[batch]).map(
                        ([department, semesters]) => {
                          if (
                            selectedDepartment !== "all" &&
                            selectedDepartment !== department
                          )
                            return null;

                          return (
                            <div key={department} className="mb-6">
                              <h5 className="text-md font-medium mb-3">
                                {department}
                              </h5>

                              {Object.entries(semesters).map(([semester]) => {
                                if (
                                  selectedSemester !== "all" &&
                                  selectedSemester !== semester
                                )
                                  return null;

                                const semesterCourses = courses.filter(
                                  (c) =>
                                    c.department === department &&
                                    c.semester === semester,
                                );

                                return (
                                  <div key={semester} className="mb-4">
                                    <h6 className="text-sm font-medium mb-2">
                                      Semester {semester}
                                    </h6>

                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                      {semesterCourses.map((course) => {
                                        const eligibleStudents =
                                          getFilteredStudents(course);

                                        return (
                                          <div
                                            key={course.id}
                                            className="bg-gray-50 rounded-lg p-4"
                                          >
                                            <div className="font-medium text-gray-900">
                                              {course.courseCode}
                                            </div>
                                            <div className="text-sm text-gray-600 mb-2">
                                              {course.courseName}
                                            </div>
                                            <div className="text-xs text-gray-500 mb-2">
                                              {course.credits} credits
                                            </div>
                                            <div className="text-sm font-medium text-blue-600">
                                              {eligibleStudents.length} eligible
                                              students
                                            </div>
                                          </div>
                                        );
                                      })}
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          );
                        },
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === "template" && (
            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Download Template
              </h3>
              <p className="text-gray-600 mb-6">
                Download the CSV template with the required format for course
                data import.
              </p>

              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
                <h4 className="font-semibold text-yellow-800 mb-2">
                  ⚠️ Important Notes for Student Mapping
                </h4>
                <ul className="text-yellow-700 text-sm space-y-1">
                  <li>
                    • Template contains only column headers (no sample data)
                  </li>
                  <li>• Fill with your actual course information</li>
                  <li>• Save as CSV or Excel format for upload</li>
                  <li>• Course codes must be unique</li>
                  <li>
                    •{" "}
                    <strong>
                      Department must match student's Course field exactly
                    </strong>
                  </li>
                  <li>
                    • Use Roman numerals for semester (I, II, III, IV, V, VI,
                    VII, VIII)
                  </li>
                  <li>
                    • Use 4-digit year for Year Joined (e.g., 2023, 2024, 2025)
                  </li>
                </ul>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                <h4 className="font-semibold text-blue-800 mb-3">
                  Required Columns (6 fields):
                </h4>
                <ul className="text-blue-700 text-sm space-y-1">
                  <li>
                    • <strong>Course Code</strong> (required, unique)
                  </li>
                  <li>
                    • <strong>Course Name</strong> (required, max 100 chars)
                  </li>
                  <li>
                    • <strong>Credits</strong> (required, positive number)
                  </li>
                  <li>
                    • <strong>Department</strong> (required, for mapping)
                  </li>
                  <li>
                    • <strong>Year Joined</strong> (required, 2020-2030)
                  </li>
                  <li>
                    • <strong>Semester</strong> (required, I-VIII Roman
                    numerals)
                  </li>
                </ul>
              </div>

              <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
                <h4 className="font-semibold text-green-800 mb-3">
                  Mapping Examples:
                </h4>
                <ul className="text-green-700 text-sm space-y-1">
                  <li>
                    <strong>Department:</strong> "Computer Science" maps to
                    students with Course = "Computer Science"
                  </li>
                  <li>
                    <strong>Year Joined:</strong> 2023 maps to students with
                    Year Joined = 2023
                  </li>
                  <li>
                    <strong>Semester:</strong> "III" maps to students with
                    Semester = "III" or "3"
                  </li>
                </ul>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-6">
                <h4 className="font-semibold text-gray-800 mb-3">
                  Semester Roman Numerals:
                </h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm text-gray-700">
                  <div>I = 1st Semester</div>
                  <div>II = 2nd Semester</div>
                  <div>III = 3rd Semester</div>
                  <div>IV = 4th Semester</div>
                  <div>V = 5th Semester</div>
                  <div>VI = 6th Semester</div>
                  <div>VII = 7th Semester</div>
                  <div>VIII = 8th Semester</div>
                </div>
              </div>

              <button
                onClick={handleDownloadTemplate}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 flex items-center gap-2"
              >
                <Download className="w-5 h-5" />
                Download Template
              </button>
            </div>
          )}

          {/* Current Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-white rounded-lg border border-gray-200 p-4 text-center">
              <div className="text-2xl font-bold text-blue-600">
                {courses.length}
              </div>
              <div className="text-sm text-gray-600">Total Courses</div>
            </div>
            <div className="bg-white rounded-lg border border-gray-200 p-4 text-center">
              <div className="text-2xl font-bold text-green-600">
                {students.length}
              </div>
              <div className="text-sm text-gray-600">Total Students</div>
            </div>
            <div className="bg-white rounded-lg border border-gray-200 p-4 text-center">
              <div className="text-2xl font-bold text-purple-600">
                {
                  new Set([
                    ...courses.map((c) => c.department),
                    ...students.map((s) => s.course),
                  ]).size
                }
              </div>
              <div className="text-sm text-gray-600">Departments</div>
            </div>
            <div className="bg-white rounded-lg border border-gray-200 p-4 text-center">
              <div className="text-2xl font-bold text-orange-600">
                {mappingStats.reduce(
                  (total, course) => total + course.totalEligibleStudents,
                  0,
                )}
              </div>
              <div className="text-sm text-gray-600">Active Mappings</div>
            </div>
          </div>

          {courses.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              📚 No courses registered yet. Upload your first course data to get
              started!
            </div>
          )}
        </div>

        {/* Manage Courses */}
        {courses.length > 0 && (
          <div className="bg-white rounded-lg border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">
                Manage Courses
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Course Code
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Course Name
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Department
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Year Joined
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Semester
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Credits
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Mapped Students
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {courses.map((course) => {
                    const mappedStudents = getFilteredStudents(course);
                    return (
                      <tr key={course.id}>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          {course.courseCode}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {course.courseName}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {course.department}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {course.yearJoined}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {course.semester}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {course.credits}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-medium ${mappedStudents.length > 0 ? "text-green-600" : "text-red-500"}`}
                          >
                            {mappedStudents.length} students
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                          <button
                            onClick={() => handleDeleteCourse(course.id)}
                            className="text-red-600 hover:text-gray-900"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default CourseRegistration;