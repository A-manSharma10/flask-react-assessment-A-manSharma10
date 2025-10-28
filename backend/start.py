#!/usr/bin/env python3
"""
Simple startup script for the Flask application
"""
import os
import sys

# Add current directory to Python path
current_dir = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, current_dir)

try:
    from app import create_app
    
    app = create_app()
    
    print("Starting Flask Comment Management API...")
    print("API will be available at: http://localhost:5000")
    print("API endpoints:")
    print("  GET  /                     - API status")
    print("  GET  /api/tasks            - Get all tasks")
    print("  GET  /api/comments/<id>    - Get comments for task")
    print("  POST /api/comments         - Create comment")
    print("  PUT  /api/comments/<id>    - Update comment")
    print("  DELETE /api/comments/<id>  - Delete comment")
    print("\nPress Ctrl+C to stop the server")
    
    app.run(debug=True, host='0.0.0.0', port=5000)
    
except ImportError as e:
    print(f"Import error: {e}")
    print("Make sure you're in the backend directory and have installed requirements:")
    print("  pip install -r requirements.txt")
    sys.exit(1)
except Exception as e:
    print(f"Error starting application: {e}")
    sys.exit(1)