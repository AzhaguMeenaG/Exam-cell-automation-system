from flask import Flask, jsonify, g
from flask_cors import CORS
from pymongo import MongoClient
from routes.students import students_bp
from routes.courses import courses_bp
import config
import traceback
import uuid


def create_app():
    app = Flask(__name__)
    CORS(app, resources={r"/*": {"origins": "*"}})
    
    # Load configuration
    app.config.from_object(config.Config)
    
    # Initialize MongoDB
    client = MongoClient(app.config['MONGO_URI'])
    db = client.get_default_database()
    app.mongo_client = client
    app.db = db

    # Make db accessible in request context
    @app.before_request
    def before_request():
        g.db = app.db

    # Register blueprints
    app.register_blueprint(students_bp, url_prefix='/api/students')
    app.register_blueprint(courses_bp, url_prefix='/api/courses')
    
    # Add root route
    @app.route('/')
    def home():
        return jsonify({"message": "Exam Cell Backend is running!"})
    
    # Error handlers
    @app.errorhandler(404)
    def not_found(error):
        return jsonify({"error": "Not found"}), 404
    
    @app.errorhandler(400)
    def bad_request(error):
        return jsonify({"error": "Bad request"}), 400
    
    @app.errorhandler(500)
    def internal_error(error):
        return jsonify({"error": "Internal server error"}), 500
    
    return app

if __name__ == '__main__':
    app = create_app()
    app.run(debug=True)