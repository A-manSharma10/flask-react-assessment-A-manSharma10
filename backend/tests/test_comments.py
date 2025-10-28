import pytest
import json
from app import create_app, db
from app.models.task import Task
from app.models.comment import Comment

@pytest.fixture
def app():
    """Create application for testing"""
    app = create_app()
    app.config['TESTING'] = True
    app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///:memory:'
    
    with app.app_context():
        db.create_all()
        # Create test task
        task = Task(title="Test Task", description="Test task for comments")
        db.session.add(task)
        db.session.commit()
        
    yield app

@pytest.fixture
def client(app):
    """Create test client"""
    return app.test_client()

@pytest.fixture
def sample_task_id(app):
    """Get sample task ID for testing"""
    with app.app_context():
        task = Task.query.first()
        return task.id

class TestCommentCRUD:
    """Test suite for comment CRUD operations"""
    
    def test_create_comment_success(self, client, sample_task_id):
        """Test successful comment creation"""
        data = {
            'task_id': sample_task_id,
            'author': 'John Doe',
            'text': 'This is a test comment'
        }
        
        response = client.post('/api/comments', 
                             data=json.dumps(data),
                             content_type='application/json')
        
        assert response.status_code == 201
        response_data = json.loads(response.data)
        assert response_data['author'] == 'John Doe'
        assert response_data['text'] == 'This is a test comment'
        assert response_data['task_id'] == sample_task_id
    
    def test_create_comment_missing_fields(self, client):
        """Test comment creation with missing required fields"""
        data = {'author': 'John Doe'}  # Missing task_id and text
        
        response = client.post('/api/comments',
                             data=json.dumps(data),
                             content_type='application/json')
        
        assert response.status_code == 400
        response_data = json.loads(response.data)
        assert 'Missing required fields' in response_data['error']
    
    def test_create_comment_invalid_task(self, client):
        """Test comment creation with non-existent task"""
        data = {
            'task_id': 999,  # Non-existent task
            'author': 'John Doe',
            'text': 'This is a test comment'
        }
        
        response = client.post('/api/comments',
                             data=json.dumps(data),
                             content_type='application/json')
        
        assert response.status_code == 404
        response_data = json.loads(response.data)
        assert response_data['error'] == 'Task not found'
    
    def test_get_comments_success(self, client, sample_task_id):
        """Test successful retrieval of comments for a task"""
        # First create a comment
        data = {
            'task_id': sample_task_id,
            'author': 'Jane Doe',
            'text': 'Test comment for retrieval'
        }
        client.post('/api/comments',
                   data=json.dumps(data),
                   content_type='application/json')
        
        # Then retrieve comments
        response = client.get(f'/api/comments/{sample_task_id}')
        
        assert response.status_code == 200
        response_data = json.loads(response.data)
        assert 'task' in response_data
        assert 'comments' in response_data
        assert len(response_data['comments']) >= 1
        assert response_data['comments'][0]['author'] == 'Jane Doe'
    
    def test_get_comments_invalid_task(self, client):
        """Test retrieval of comments for non-existent task"""
        response = client.get('/api/comments/999')
        
        assert response.status_code == 404
        response_data = json.loads(response.data)
        assert response_data['error'] == 'Task not found'
    
    def test_update_comment_success(self, client, sample_task_id):
        """Test successful comment update"""
        # Create a comment first
        create_data = {
            'task_id': sample_task_id,
            'author': 'Original Author',
            'text': 'Original text'
        }
        create_response = client.post('/api/comments',
                                    data=json.dumps(create_data),
                                    content_type='application/json')
        comment_id = json.loads(create_response.data)['id']
        
        # Update the comment
        update_data = {
            'author': 'Updated Author',
            'text': 'Updated text'
        }
        response = client.put(f'/api/comments/{comment_id}',
                            data=json.dumps(update_data),
                            content_type='application/json')
        
        assert response.status_code == 200
        response_data = json.loads(response.data)
        assert response_data['author'] == 'Updated Author'
        assert response_data['text'] == 'Updated text'
    
    def test_update_comment_not_found(self, client):
        """Test update of non-existent comment"""
        update_data = {'text': 'Updated text'}
        response = client.put('/api/comments/999',
                            data=json.dumps(update_data),
                            content_type='application/json')
        
        assert response.status_code == 404
        response_data = json.loads(response.data)
        assert response_data['error'] == 'Comment not found'
    
    def test_delete_comment_success(self, client, sample_task_id):
        """Test successful comment deletion"""
        # Create a comment first
        create_data = {
            'task_id': sample_task_id,
            'author': 'To Be Deleted',
            'text': 'This comment will be deleted'
        }
        create_response = client.post('/api/comments',
                                    data=json.dumps(create_data),
                                    content_type='application/json')
        comment_id = json.loads(create_response.data)['id']
        
        # Delete the comment
        response = client.delete(f'/api/comments/{comment_id}')
        
        assert response.status_code == 200
        response_data = json.loads(response.data)
        assert response_data['message'] == 'Comment deleted successfully'
        
        # Verify comment is deleted
        get_response = client.get(f'/api/comments/{sample_task_id}')
        comments = json.loads(get_response.data)['comments']
        assert not any(c['id'] == comment_id for c in comments)
    
    def test_delete_comment_not_found(self, client):
        """Test deletion of non-existent comment"""
        response = client.delete('/api/comments/999')
        
        assert response.status_code == 404
        response_data = json.loads(response.data)
        assert response_data['error'] == 'Comment not found'
    
    def test_get_tasks_endpoint(self, client):
        """Test the helper endpoint for getting all tasks"""
        response = client.get('/api/tasks')
        
        assert response.status_code == 200
        response_data = json.loads(response.data)
        assert isinstance(response_data, list)
        assert len(response_data) >= 1
        assert 'title' in response_data[0]