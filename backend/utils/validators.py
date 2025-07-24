import re
from datetime import datetime, timedelta
from pymongo import MongoClient

def validate_student_data(data):
    errors = []
    
    register_number = str(data.get('registerNumber', '')).strip()
    if not register_number:
        errors.append("Register Number is required")
    
    student_name = str(data.get('studentName', '')).strip()
    if not student_name or len(student_name) > 50:
        errors.append("Student Name is required and must be less than 50 characters")
    
    email = str(data.get('email', '')).strip()
    if not email or '@' not in email:
        errors.append("Valid email is required")
    
    mobile = str(data.get('mobile', '')).strip()
    if not mobile or not re.match(r'^\d{10}$', mobile):
        errors.append("Valid 10-digit mobile number is required")
    
    course = str(data.get('course', '')).strip()
    if not course:
        errors.append("Course is required")
    
    batch = str(data.get('batch', '')).strip()
    if not batch:
        errors.append("Batch is required")
    
    roll_no = str(data.get('rollNo', '')).strip()
    if not roll_no:
        errors.append("Roll Number is required")
    
    admission_date = str(data.get('admissionDate', '')).strip()
    if not admission_date:
        errors.append("Admission Date is required")
    else:
        try:
            # Accept both string and Excel serial date
            if admission_date.isdigit():
                # Excel serial date to YYYY-MM-DD
                base_date = datetime(1899, 12, 30)
                admission_date_obj = base_date + timedelta(days=int(admission_date))
            else:
                admission_date_obj = datetime.strptime(admission_date, '%Y-%m-%d')
        except Exception:
            errors.append("Invalid Admission Date format (YYYY-MM-DD or Excel serial)")
    
    gender = str(data.get('gender', '')).strip()
    if not gender or gender not in ['Male', 'Female', 'Other']:
        errors.append("Gender must be Male, Female, or Other")
    
    semester = str(data.get('semester', '')).strip().upper()
    valid_semesters = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII']
    if not semester or semester not in valid_semesters:
        errors.append("Semester must be I, II, III, IV, V, VI, VII, or VIII")
    
    # Add similar string conversion for other fields as needed
    # Example: phone, pinCode, aadharNo
    phone = str(data.get('phone', '')).strip()
    pin_code = str(data.get('pinCode', '')).strip()
    aadhar_no = str(data.get('aadharNo', '')).strip()
    # ...
    
    return errors if errors else None

def validate_course_data(data):
    errors = []
    
    course_code = str(data.get('courseCode', '')).strip()
    if not course_code:
        errors.append("Course Code is required")
    
    course_name = str(data.get('courseName', '')).strip()
    if not course_name or len(course_name) > 100:
        errors.append("Course Name is required and must be less than 100 characters")
    
    credits = str(data.get('credits', '')).strip()
    if not credits.isdigit() or int(credits) <= 0:
        errors.append("Credits must be a positive number")
    
    department = str(data.get('department', '')).strip()
    if not department:
        errors.append("Department is required")
    
    year_joined = str(data.get('yearJoined', '')).strip()
    if not year_joined.isdigit() or int(year_joined) < 2020 or int(year_joined) > 2030:
        errors.append("Year Joined must be a valid year between 2020 and 2030")
    
    semester = str(data.get('semester', '')).strip().upper()
    valid_semesters = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII']
    if not semester or semester not in valid_semesters:
        errors.append("Semester must be a Roman numeral from I to VIII")
    
    batch = str(data.get('batch', '')).strip()
    if not batch:
        errors.append("Batch is required")
    
    year = str(data.get('year', '')).strip()
    if not year:
        errors.append("Year is required")
    
    type_ = str(data.get('type', '')).strip()
    if not type_:
        errors.append("Type is required")
    
    return errors if errors else None

if __name__ == '__main__':
    app = create_app()
    app.run(debug=True)