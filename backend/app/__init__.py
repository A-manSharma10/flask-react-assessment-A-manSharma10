from flask import Flask
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS
import os

db = SQLAlchemy()

def create_app():
    """Application factory pattern"""
    app = Flask(__name__)
    
    # Configuration
    app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///comments.db'
    app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
    app.config['SECRET_KEY'] = os.environ.get('SECRET_KEY', 'dev-secret-key')
    
    # Initialize extensions
    db.init_app(app)
    CORS(app)
    
    # Add a simple test route
    @app.route('/')
    def index():
        return {'message': 'Flask Comment Management API is running!', 'status': 'success'}
    
    # Register blueprints
    from app.routes.comments import comments_bp
    app.register_blueprint(comments_bp, url_prefix='/api')
    
    # Create tables
    with app.app_context():
        db.create_all()
        # Create sample task if none exists
        from app.models.task import Task
        if not Task.query.first():
            sample_task = Task(title="Sample Task", description="This is a sample task for testing comments")
            db.session.add(sample_task)
            db.session.commit()
    
    return app