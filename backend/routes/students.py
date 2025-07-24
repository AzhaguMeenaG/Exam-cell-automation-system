from flask import Blueprint, request, jsonify, g
from utils.validators import validate_student_data
from utils.storage import process_student_file
import uuid
from datetime import datetime
import re

students_bp = Blueprint('students', __name__)

@students_bp.route('/', methods=['GET'])
def get_students():
    try:
        batch = request.args.get('batch', 'all')
        department = request.args.get('department', 'all')
        search = request.args.get('search', '')
        
        query = {}
        if batch != 'all':
            query['batch'] = batch
        if department != 'all':
            query['course'] = department
        if search:
            query['$or'] = [
                {"studentName": {"$regex": search, "$options": "i"}},
                {"registerNumber": {"$regex": search, "$options": "i"}}
            ]
        students = list(g.db.students.find(query))
        for s in students:
            s['_id'] = str(s['_id'])
        return jsonify(students)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@students_bp.route('/', methods=['POST'])
def add_student():
    try:
        data = request.get_json()
        print("Received data:", data)
        errors = validate_student_data(data)
        if errors:
            print("Validation errors:", errors)
            return jsonify({"errors": errors}), 400
        student = {
            "_id": str(uuid.uuid4()),
            "registerNumber": data.get('registerNumber', ''),
            "studentName": data.get('studentName', ''),
            "admissionDate": data.get('admissionDate', ''),
            "batch": data.get('batch', ''),
            "course": data.get('course', ''),
            "section": data.get('section', ''),
            "semester": data.get('semester', ''),
            "studentCategory": data.get('studentCategory', ''),
            "admissionType": data.get('admissionType', ''),
            "yearJoined": data.get('yearJoined', ''),
            "applicationNo": data.get('applicationNo', ''),
            "rollNo": data.get('rollNo', ''),
            "residentialType": data.get('residentialType', ''),
            "gender": data.get('gender', ''),
            "dateOfBirth": data.get('dateOfBirth', ''),
            "nationality": data.get('nationality', ''),
            "religion": data.get('religion', ''),
            "community": data.get('community', ''),
            "address": data.get('address', ''),
            "nativePlace": data.get('nativePlace', ''),
            "city": data.get('city', ''),
            "pinCode": data.get('pinCode', ''),
            "phone": data.get('phone', ''),
            "mobile": data.get('mobile', ''),
            "fatherName": data.get('fatherName', ''),
            "fatherOccupation": data.get('fatherOccupation', ''),
            "motherName": data.get('motherName', ''),
            "bloodGroup": data.get('bloodGroup', ''),
            "fatherIncome": data.get('fatherIncome', ''),
            "firstGraduate": data.get('firstGraduate', ''),
            "idMark1": data.get('idMark1', ''),
            "idMark2": data.get('idMark2', ''),
            "aadharNo": data.get('aadharNo', ''),
            "email": data.get('email', ''),
            "photoUrl": data.get('photoUrl', ''),
            "status": 'active',
            "registrationDate": datetime.utcnow().strftime('%Y-%m-%d')
        }
        g.db.students.insert_one(student)
        student['_id'] = str(student['_id'])
        return jsonify(student), 201
    except Exception as e:
        import traceback
        traceback.print_exc()
        return jsonify({"error": str(e)}), 500

@students_bp.route('/<string:student_id>', methods=['DELETE'])
def delete_student(student_id):
    try:
        result = g.db.students.delete_one({'_id': student_id})
        if result.deleted_count == 0:
            return jsonify({"error": "Student not found"}), 404
        return jsonify({"message": "Student deleted successfully"}), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@students_bp.route('/import', methods=['POST'])
def import_students():
    try:
        if 'file' not in request.files:
            return jsonify({"error": "No file uploaded"}), 400
        
        file = request.files['file']
        if file.filename == '':
            return jsonify({"error": "No selected file"}), 400
        
        # Process the file
        result = process_student_file(file)
        
        if 'errors' in result:
            return jsonify(result), 400
        
        # Save valid students to database
        for student_data in result['valid']:
            student = {
                "_id": str(uuid.uuid4()),
                "registerNumber": student_data['Register Number'],
                "studentName": student_data['Student Name'],
                "admissionDate": student_data['Admission Date'],
                "batch": student_data['Batch'],
                "course": student_data['Course'],
                "section": student_data.get('Section', ''),
                "semester": student_data['Semester'],
                "studentCategory": student_data.get('Student Category', ''),
                "admissionType": student_data.get('Admission Type', ''),
                "yearJoined": int(student_data['Year Joined']),
                "applicationNo": student_data.get('Application No', ''),
                "rollNo": student_data['Roll No'],
                "residentialType": student_data.get('Residential Type', ''),
                "gender": student_data['Gender'],
                "dateOfBirth": student_data.get('Date of Birth', ''),
                "nationality": student_data.get('Nationality', ''),
                "religion": student_data.get('Religion', ''),
                "community": student_data.get('Community', ''),
                "address": student_data.get('Address', ''),
                "nativePlace": student_data.get('Native Place', ''),
                "city": student_data.get('City', ''),
                "pinCode": student_data.get('Pin Code', ''),
                "phone": student_data.get('Phone', ''),
                "mobile": student_data['Mobile'],
                "fatherName": student_data.get('Father Name', ''),
                "fatherOccupation": student_data.get('Father Occupation', ''),
                "motherName": student_data.get('Mother Name', ''),
                "bloodGroup": student_data.get('Blood Group', ''),
                "fatherIncome": student_data.get('Father Income', ''),
                "firstGraduate": student_data.get('First Graduate', ''),
                "idMark1": student_data.get('ID Mark 1', ''),
                "idMark2": student_data.get('ID Mark 2', ''),
                "aadharNo": student_data.get('Aadhar No', ''),
                "email": student_data['Email'],
                "photoUrl": student_data.get('Photo URL', ''),
                "status": 'active',
                "registrationDate": datetime.utcnow().strftime('%Y-%m-%d')
            }
            g.db.students.insert_one(student)
        
        return jsonify({
            "message": f"Successfully imported {len(result['valid'])} students",
            "invalid": result.get('invalid', [])
        }), 201
    
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@students_bp.route('/template', methods=['GET'])
def download_template():
    # Generate CSV template
    headers = [
        'Register Number', 'Student Name', 'Admission Date', 'Batch', 'Course', 'Section',
        'Semester', 'Student Category', 'Admission Type', 'Year Joined', 'Application No',
        'Roll No', 'Residential Type', 'Gender', 'Date of Birth', 'Nationality', 'Religion',
        'Community', 'Address', 'Native Place', 'City', 'Pin Code', 'Phone', 'Mobile',
        'Father Name', 'Father Occupation', 'Mother Name', 'Blood Group', 'Father Income',
        'First Graduate', 'ID Mark 1', 'ID Mark 2', 'Aadhar No', 'Email', 'Photo URL'
    ]
    
    # Create CSV in memory
    import io
    import csv
    
    output = io.StringIO()
    writer = csv.writer(output)
    writer.writerow(headers)
    
    output.seek(0)
    
    return Response(
        output,
        mimetype="text/csv",
        headers={"Content-disposition": "attachment; filename=student_registration_template.csv"}
    )