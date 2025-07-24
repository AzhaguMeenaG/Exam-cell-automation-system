import { useState, useEffect } from "react";
import Layout from "@/components/Layout";
//import StatsCard from "@/components/StatsCard";
import {
  Award,
  TrendingUp,
  Users,
  Search,
  Filter,
  Download,
  Plus,
  BarChart3,
  FileText,
  Edit,
  Eye,
  Upload,
  FileSpreadsheet,
  Printer,
} from "lucide-react";
import { storage } from "@/utils/Storage.js";

const Results = () => {
  const [results, setResults] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedExam, setSelectedExam] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [selectedSemester] = useState("all");
  const [selectedYear] = useState("all");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const allResults = storage.getResults();
      setResults(allResults);
    } catch (e) {
      setError("Failed to load results.");
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, []);

  const getGradeBadgeColor = (grade) => {
    switch (grade) {
      case "A+":
        return "bg-green-100 text-green-800";
      case "A":
        return "bg-green-100 text-green-700";
      case "B+":
        return "bg-blue-100 text-blue-700";
      case "B":
        return "bg-blue-100 text-blue-800";
      case "C":
        return "bg-yellow-100 text-yellow-800";
      case "D":
        return "bg-orange-100 text-orange-800";
      case "F":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusBadge = (status) => {
    const colors = {
      pass: "green",
      fail: "red",
      absent: "gray",
    };
    const labels = {
      pass: "Pass",
      fail: "Fail",
      absent: "Absent",
    };

    return <span style={{ color: colors[status], border: '1px solid', padding: '2px 5px', borderRadius: '5px' }}>{labels[status]}</span>;
  };

  const filteredResults = results.filter((result) => {
    const matchesSearch =
      result.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      result.rollNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      result.courseName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      result.subjectCode.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesExam =
      selectedExam === "all" || result.examId === selectedExam;
    const matchesStatus =
      selectedStatus === "all" || result.status === selectedStatus;
    const matchesSemester =
      selectedSemester === "all" ||
      result.semester.toString() === selectedSemester;
    const matchesYear =
      selectedYear === "all" || result.year.toString() === selectedYear;

    return (
      matchesSearch &&
      matchesExam &&
      matchesStatus &&
      matchesSemester &&
      matchesYear
    );
  });

  const stats = {
    totalResults: results.length,
    passCount: results.filter((r) => r.status === "pass").length,
    failCount: results.filter((r) => r.status === "fail").length,
    averagePercentage:
      results.reduce((sum, r) => sum + r.percentage, 0) / results.length,
  };

  const handleExportResults = () => {
    const dataStr = JSON.stringify(filteredResults, null, 2);
    const dataUri =
      "data:application/json;charset=utf-8," + encodeURIComponent(dataStr);
    const exportFileDefaultName = "exam_results.json";
    const linkElement = document.createElement("a");
    linkElement.setAttribute("href", dataUri);
    linkElement.setAttribute("download", exportFileDefaultName);
    linkElement.click();
  };

  const handleFileUpload = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.name.endsWith(".xlsx") && !file.name.endsWith(".xls")) {
      setError("Please upload an Excel file (.xlsx or .xls)");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // In a real application, you would use a library like xlsx to parse the Excel file
      // For demo purposes, I'll simulate the Excel parsing with mock data
      await new Promise((resolve) => setTimeout(resolve, 2000)); // Simulate processing time

      const mockExcelData = [
        {
          studentName: "John Doe",
          registerNumber: "CSE001",
          photo: "/placeholder.svg",
          dateOfBirth: "15/03/2002",
          examMonth: "November",
          examYear: "2024",
          dateOfPublication: "15/12/2024",
          gender: "Male",
          programme: "B.Tech",
          branch: "Computer Science Engineering",
          regulation: "R20",
          semesterNo: 5,
          courses: [
            {
              courseCode: "CSE301",
              courseName: "Data Structures and Algorithms",
              grade: "A",
              result: "pass",
            },
            {
              courseCode: "CSE302",
              courseName: "Programming Lab",
              grade: "B+",
              result: "pass",
            },
            {
              courseCode: "CSE303",
              courseName: "Database Management Systems",
              grade: "A+",
              result: "pass",
            },
            {
              courseCode: "CSE304",
              courseName: "Computer Networks",
              grade: "B",
              result: "pass",
            },
            {
              courseCode: "CSE305",
              courseName: "Operating Systems",
              grade: "A",
              result: "pass",
            },
          ],
          overallResult: "pass",
        },
        {
          studentName: "Jane Smith",
          registerNumber: "ECE001",
          photo: "/placeholder.svg",
          dateOfBirth: "22/07/2001",
          examMonth: "November",
          examYear: "2024",
          dateOfPublication: "15/12/2024",
          gender: "Female",
          programme: "B.Tech",
          branch: "Electronics & Communication Engineering",
          regulation: "R20",
          semesterNo: 7,
          courses: [
            {
              courseCode: "ECE401",
              courseName: "Digital Signal Processing",
              grade: "A+",
              result: "pass",
            },
            {
              courseCode: "ECE402",
              courseName: "VLSI Design",
              grade: "A",
              result: "pass",
            },
            {
              courseCode: "ECE403",
              courseName: "Microprocessors",
              grade: "A+",
              result: "pass",
            },
            {
              courseCode: "ECE404",
              courseName: "Communication Systems",
              grade: "A",
              result: "pass",
            },
            {
              courseCode: "ECE405",
              courseName: "Control Systems",
              grade: "B+",
              result: "pass",
            },
          ],
          overallResult: "pass",
        },
      ];

      setResults(prevResults => [...prevResults, ...mockExcelData]);
    } catch (err) {
      setError("Failed to process the Excel file. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="p-6 text-center">Loading results...</div>
      </Layout>
    );
  }

  if (error) {
    return (
      <Layout>
        <div className="p-6 text-center text-red-600">Error: {error}</div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8 grid gap-4 md:grid-cols-4">
          <StatsCard
            title="Total Results"
            value={stats.totalResults}
            icon={FileText}
            iconColor="text-blue-600"
            iconBgColor="bg-blue-100"
          />
          <StatsCard
            title="Pass Count"
            value={stats.passCount}
            icon={Award}
            iconColor="text-green-600"
            iconBgColor="bg-green-100"
          />
          <StatsCard
            title="Fail Count"
            value={stats.failCount}
            icon={TrendingUp}
            iconColor="text-red-600"
            iconBgColor="bg-red-100"
          />
          <StatsCard
            title="Average %"
            value={isNaN(stats.averagePercentage) ? 0 : stats.averagePercentage.toFixed(2)}
            icon={Users}
            iconColor="text-purple-600"
            iconBgColor="bg-purple-100"
          />
        </div>

        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-1 items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 transform text-gray-400" />
              <input
                type="text"
                placeholder="Search results..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full rounded-lg border border-gray-300 pl-10 pr-4 py-2 focus:border-blue-500 focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-gray-400" />
              <select
                value={selectedExam}
                onChange={(e) => setSelectedExam(e.target.value)}
                className="rounded-lg border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none"
              >
                <option value="all">All Exams</option>
                {/* Add exam options dynamically if available */}
              </select>
            </div>

            <div className="flex items-center gap-2">
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="rounded-lg border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none"
              >
                <option value="all">All Status</option>
                <option value="pass">Pass</option>
                <option value="fail">Fail</option>
                <option value="absent">Absent</option>
              </select>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-gray-300 px-4 py-2 hover:bg-gray-50">
              <Upload className="h-4 w-4" />
              <span>Upload Results</span>
              <input
                type="file"
                accept=".xlsx,.xls"
                className="hidden"
                onChange={handleFileUpload}
              />
            </label>

            <button
              onClick={handleExportResults}
              className="flex items-center gap-2 rounded-lg border border-gray-300 px-4 py-2 hover:bg-gray-50"
            >
              <Download className="h-4 w-4" />
              <span>Export</span>
            </button>
          </div>
        </div>

        {error && (
          <div className="mb-4 rounded-lg bg-red-100 p-4 text-red-700">
            {error}
          </div>
        )}

        {loading ? (
          <div className="flex items-center justify-center py-8">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-500 border-t-transparent"></div>
          </div>
        ) : (
          <div className="overflow-x-auto bg-white rounded-lg shadow">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Student Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Roll Number</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Course</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Subject Code</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Grade</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Percentage</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredResults.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="text-center py-8 text-gray-500">No results found.</td>
                  </tr>
                ) : (
                  filteredResults.map((result, idx) => (
                    <tr key={idx}>
                      <td className="px-6 py-4 whitespace-nowrap">{result.studentName}</td>
                      <td className="px-6 py-4 whitespace-nowrap">{result.rollNumber}</td>
                      <td className="px-6 py-4 whitespace-nowrap">{result.courseName}</td>
                      <td className="px-6 py-4 whitespace-nowrap">{result.subjectCode}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getGradeBadgeColor(result.grade)}`}>
                          {result.grade}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">{getStatusBadge(result.status)}</td>
                      <td className="px-6 py-4 whitespace-nowrap">{result.percentage}%</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Results;