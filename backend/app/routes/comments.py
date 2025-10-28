from flask import Blueprint, request, jsonify
from app import db
from app.models.comment import Comment
from app.models.task import Task

comments_bp = Blueprint('comments', __name__)

@comments_bp.route('/comments', methods=['POST'])
def create_comment():
    """Add a new comment for a task"""
    try:
        data = request.get_json()
        
        # Validate required fields
        if not data or not all(k in data for k in ('task_id', 'author', 'text')):
            return jsonify({'error': 'Missing required fields: task_id, author, text'}), 400
        
        # Validate task exists
        task = Task.query.get(data['task_id'])
        if not task:
            return jsonify({'error': 'Task not found'}), 404
        
        # Create new comment
        comment = Comment(
            task_id=data['task_id'],
            author=data['author'].strip(),
            text=data['text'].strip()
        )
        
        db.session.add(comment)
        db.session.commit()
        
        return jsonify(comment.to_dict()), 201
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

@comments_bp.route('/comments/<int:task_id>', methods=['GET'])
def get_comments(task_id):
    """Get all comments for a specific task"""
    try:
        # Validate task exists
        task = Task.query.get(task_id)
        if not task:
            return jsonify({'error': 'Task not found'}), 404
        
        # Get comments ordered by creation date
        comments = Comment.query.filter_by(task_id=task_id).order_by(Comment.created_at.desc()).all()
        
        return jsonify({
            'task': task.to_dict(),
            'comments': [comment.to_dict() for comment in comments]
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@comments_bp.route('/comments/<int:comment_id>', methods=['PUT'])
def update_comment(comment_id):
    """Edit an existing comment"""
    try:
        comment = Comment.query.get(comment_id)
        if not comment:
            return jsonify({'error': 'Comment not found'}), 404
        
        data = request.get_json()
        if not data:
            return jsonify({'error': 'No data provided'}), 400
        
        # Update fields if provided
        if 'author' in data:
            comment.author = data['author'].strip()
        if 'text' in data:
            comment.text = data['text'].strip()
        
        db.session.commit()
        
        return jsonify(comment.to_dict()), 200
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

@comments_bp.route('/comments/<int:comment_id>', methods=['DELETE'])
def delete_comment(comment_id):
    """Delete a comment"""
    try:
        comment = Comment.query.get(comment_id)
        if not comment:
            return jsonify({'error': 'Comment not found'}), 404
        
        db.session.delete(comment)
        db.session.commit()
        
        return jsonify({'message': 'Comment deleted successfully'}), 200
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

@comments_bp.route('/tasks', methods=['GET'])
def get_tasks():
    """Get all tasks (helper endpoint for frontend)"""
    try:
        tasks = Task.query.all()
        return jsonify([task.to_dict() for task in tasks]), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500