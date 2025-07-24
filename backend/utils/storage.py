import pandas as pd
from io import StringIO
from datetime import datetime

def process_student_file(file):
    try:
        # Read file based on extension
        if file.filename.lower().endswith('.csv'):
            df = pd.read_csv(file)
        elif file.filename.lower().endswith(('.xlsx', '.xls')):
            df = pd.read_excel(file)
        else:
            return {"error": "Invalid file format. Only CSV and Excel files are supported."}
        
        # Convert to list of dicts
        data = df.where(pd.notnull(df), None).to_dict('records')
        
        # Validate each record
        valid = []
        invalid = []
        
        for idx, record in enumerate(data, start=2):  # row numbers start at 2 (header is 1)
            errors = []
            
            # Required fields
            if not record.get('Register Number'):
                errors.append("Register Number is required")
            if not record.get('Student Name') or len(str(record['Student Name'])) > 50:
                errors.append("Student Name is required and must be less than 50 characters")
            if not record.get('Email') or '@' not in str(record['Email']):
                errors.append("Valid email is required")
            if not record.get('Mobile') or not str(record['Mobile']).isdigit() or len(str(record['Mobile'])) != 10:
                errors.append("Valid 10-digit mobile number is required")
            if not record.get('Course'):
                errors.append("Course is required")
            if not record.get('Batch'):
                errors.append("Batch is required")
            if not record.get('Roll No'):
                errors.append("Roll Number is required")
            if not record.get('Admission Date'):
                errors.append("Admission Date is required")
            if not record.get('Gender') or str(record['Gender']).title() not in ['Male', 'Female', 'Other']:
                errors.append("Gender must be Male, Female, or Other")
            if not record.get('Semester') or str(record['Semester']).upper() not in ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII']:
                errors.append("Semester must be I, II, III, IV, V, VI, VII, or VIII")
            
            if errors:
                invalid.append({"row": idx, "errors": errors})
            else:
                valid.append(record)
        
        return {"valid": valid, "invalid": invalid}
    
    except Exception as e:
        return {"error": f"Error processing file: {str(e)}"}

def process_course_file(file):
    try:
        # Read file based on extension
        if file.filename.lower().endswith('.csv'):
            df = pd.read_csv(file)
        elif file.filename.lower().endswith(('.xlsx', '.xls')):
            df = pd.read_excel(file)
        else:
            return {"error": "Invalid file format. Only CSV and Excel files are supported."}
        
        # Convert to list of dicts
        data = df.where(pd.notnull(df), None).to_dict('records')
        
        # Validate each record
        valid = []
        invalid = []
        
        for idx, record in enumerate(data, start=2):  # row numbers start at 2 (header is 1)
            errors = []
            
            # Required fields
            if not record.get('Course Code'):
                errors.append("Course Code is required")
            if not record.get('Course Name') or len(str(record['Course Name'])) > 100:
                errors.append("Course Name is required and must be less than 100 characters")
            if not record.get('Credits') or not str(record['Credits']).isdigit() or int(record['Credits']) <= 0:
                errors.append("Credits must be a positive number")
            if not record.get('Department'):
                errors.append("Department is required")
            if not record.get('Year Joined') or not str(record['Year Joined']).isdigit() or int(record['Year Joined']) < 2020 or int(record['Year Joined']) > 2030:
                errors.append("Year Joined must be a valid year between 2020 and 2030")
            if not record.get('Semester') or str(record['Semester']).upper() not in ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII']:
                errors.append("Semester must be a Roman numeral from I to VIII")
            if not record.get('Batch'):
                errors.append("Batch is required")
            if not record.get('Year'):
                errors.append("Year is required")
            if not record.get('Type'):
                errors.append("Type is required")
            
            if errors:
                invalid.append({"row": idx, "errors": errors})
            else:
                valid.append(record)
        
        return {"valid": valid, "invalid": invalid}
    
    except Exception as e:
        return {"error": f"Error processing file: {str(e)}"}