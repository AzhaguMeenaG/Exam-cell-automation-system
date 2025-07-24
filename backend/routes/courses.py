from flask import Blueprint, request, jsonify, g
from utils.validators import validate_course_data
from utils.storage import process_course_file
import uuid
from datetime import datetime

courses_bp = Blueprint('courses', __name__)

@courses_bp.route('/', methods=['GET'])
def get_courses():
    try:
        courses = list(g.db.courses.find())
        for c in courses:
            c['_id'] = str(c['_id'])
        return jsonify(courses)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@courses_bp.route('/', methods=['POST'])
def add_course():
    try:
        data = request.get_json()
        errors = validate_course_data(data)
        if errors:
            return jsonify({"errors": errors}), 400
        course = {
            "_id": str(uuid.uuid4()),
            "courseCode": data['courseCode'],
            "courseName": data['courseName'],
            "credits": int(data['credits']),
            "department": data['department'],
            "yearJoined": int(data['yearJoined']),
            "semester": data['semester'],
            "batch": data['batch'],
            "year": data['year'],
            "type": data['type'],
            "status": 'active',
            "registrationDate": datetime.utcnow().strftime('%Y-%m-%d')
        }
        g.db.courses.insert_one(course)
        course['_id'] = str(course['_id'])
        return jsonify(course), 201
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@courses_bp.route('/<string:course_id>', methods=['DELETE'])
def delete_course(course_id):
    try:
        result = g.db.courses.delete_one({'_id': course_id})
        if result.deleted_count == 0:
            return jsonify({"error": "Course not found"}), 404
        return jsonify({"message": "Course deleted successfully"}), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@courses_bp.route('/import', methods=['POST'])
def import_courses():
    try:
        if 'file' not in request.files:
            return jsonify({"error": "No file uploaded"}), 400
        
        file = request.files['file']
        if file.filename == '':
            return jsonify({"error": "No selected file"}), 400
        
        # Process the file
        result = process_course_file(file)
        
        if 'errors' in result:
            return jsonify(result), 400
        
        # Save valid courses to database
        for course_data in result['valid']:
            course = {
                "_id": str(uuid.uuid4()),
                "courseCode": course_data['Course Code'],
                "courseName": course_data['Course Name'],
                "credits": int(course_data['Credits']),
                "department": course_data['Department'],
                "yearJoined": int(course_data['Year Joined']),
                "semester": course_data['Semester'],
                "batch": course_data['Batch'],
                "year": course_data['Year'],
                "type": course_data['Type'],
                "status": 'active',
                "registrationDate": datetime.utcnow().strftime('%Y-%m-%d')
            }
            g.db.courses.insert_one(course)
        
        return jsonify({
            "message": f"Successfully imported {len(result['valid'])} courses",
            "invalid": result.get('invalid', [])
        }), 201
    
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@courses_bp.route('/template', methods=['GET'])
def download_template():
    # Generate CSV template
    headers = [
        'Course Code', 'Course Name', 'Credits', 'Department',
        'Year Joined', 'Semester', 'Batch', 'Year', 'Type'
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
        headers={"Content-disposition": "attachment; filename=course_registration_template.csv"}
    )

@courses_bp.route('/mapping', methods=['GET'])
def get_course_mapping():
    try:
        batch = request.args.get('batch', 'all')
        department = request.args.get('department', 'all')
        semester = request.args.get('semester', 'all')
        
        # Get all courses with filters
        query = g.db.courses.find()
        
        if batch != 'all':
            query = query.filter({'batch': batch})
        if department != 'all':
            query = query.filter({'department': department})
        if semester != 'all':
            query = query.filter({'semester': semester})
        
        courses = list(query)
        
        # Get mapping stats for each course
        mapping_stats = []
        for course in courses:
            # Find eligible students
            students = list(g.db.students.find({
                'course': course['department'],
                'yearJoined': course['yearJoined'],
                'semester': course['semester']
            }))
            
            mapping_stats.append({
                "course": course,
                "eligibleStudents": len(students),
                "sampleStudents": [{
                    "name": s['studentName'],
                    "registerNumber": s['registerNumber']
                } for s in students[:3]] if students else []
            })
        
        return jsonify(mapping_stats)
    
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@courses_bp.route('/report', methods=['GET'])
def generate_report():
    try:
        from utils.reports import generate_course_report
        
        batch = request.args.get('batch', 'all')
        department = request.args.get('department', 'all')
        semester = request.args.get('semester', 'all')
        
        # Generate PDF report
        pdf_bytes = generate_course_report(batch, department, semester)
        
        return Response(
            pdf_bytes,
            mimetype="application/pdf",
            headers={"Content-disposition": "attachment; filename=course_mapping_report.pdf"}
        )
    
    except Exception as e:
        return jsonify({"error": str(e)}), 500