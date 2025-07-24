"""
models.py
Define helper functions or document schema comments for MongoDB collections.
"""

# Example: Student document structure
# {
#   "_id": ObjectId,
#   "registerNumber": str,
#   "studentName": str,
#   ...
# }

# You can add helper functions for validation or transformation here if needed.

from datetime import datetime
from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()

class Student(db.Model):
    __tablename__ = 'students'
    
    id = db.Column(db.String(36), primary_key=True)
    register_number = db.Column(db.String(20), unique=True, nullable=False)
    student_name = db.Column(db.String(100), nullable=False)
    admission_date = db.Column(db.Date, nullable=False)
    batch = db.Column(db.String(20), nullable=False)
    course = db.Column(db.String(100), nullable=False)
    section = db.Column(db.String(10))
    semester = db.Column(db.String(10), nullable=False)
    student_category = db.Column(db.String(50))
    admission_type = db.Column(db.String(50))
    year_joined = db.Column(db.Integer, nullable=False)
    application_no = db.Column(db.String(50))
    roll_no = db.Column(db.String(50), nullable=False)
    residential_type = db.Column(db.String(20))
    gender = db.Column(db.String(10), nullable=False)
    date_of_birth = db.Column(db.Date)
    nationality = db.Column(db.String(50))
    religion = db.Column(db.String(50))
    community = db.Column(db.String(50))
    address = db.Column(db.Text)
    native_place = db.Column(db.String(100))
    city = db.Column(db.String(50))
    pin_code = db.Column(db.String(10))
    phone = db.Column(db.String(15))
    mobile = db.Column(db.String(15), nullable=False)
    father_name = db.Column(db.String(100))
    father_occupation = db.Column(db.String(100))
    mother_name = db.Column(db.String(100))
    blood_group = db.Column(db.String(10))
    father_income = db.Column(db.String(20))
    first_graduate = db.Column(db.String(10))
    id_mark_1 = db.Column(db.String(100))
    id_mark_2 = db.Column(db.String(100))
    aadhar_no = db.Column(db.String(20))
    email = db.Column(db.String(100), nullable=False, unique=True)
    photo_url = db.Column(db.Text)
    registration_date = db.Column(db.Date, default=datetime.utcnow)
    status = db.Column(db.String(10), default='active')
    
    def to_dict(self):
        return {c.name: getattr(self, c.name) for c in self.__table__.columns}

class Course(db.Model):
    __tablename__ = 'courses'
    
    id = db.Column(db.String(36), primary_key=True)
    course_code = db.Column(db.String(20), unique=True, nullable=False)
    course_name = db.Column(db.String(100), nullable=False)
    credits = db.Column(db.Integer, nullable=False)
    department = db.Column(db.String(100), nullable=False)
    year_joined = db.Column(db.Integer, nullable=False)
    semester = db.Column(db.String(10), nullable=False)
    batch = db.Column(db.String(20), nullable=False)
    year = db.Column(db.String(10), nullable=False)
    type = db.Column(db.String(50), nullable=False)
    registration_date = db.Column(db.Date, default=datetime.utcnow)
    status = db.Column(db.String(10), default='active')
    
    def to_dict(self):
        return {c.name: getattr(self, c.name) for c in self.__table__.columns}